<?php

use App\Models\Post;

it('redirects guests away from the dashboard', function () {
    $this->get('/dashboard')->assertRedirect('/login');
});

it('shows the dashboard to an authenticated user', function () {
    $this->actingAs(user())->get('/dashboard')->assertStatus(200);
});

it('creates a post and rewards the author', function () {
    $author = user(['solde' => 0]);

    $this->actingAs($author)->post('/dashboard', [
        'title' => 'My first post',
        'description' => 'Some content',
    ])->assertRedirect('/dashboard');

    $this->assertDatabaseHas('posts', ['title' => 'My first post', 'user_id' => $author->id]);
    expect($author->fresh()->solde)->toBe(8.0);
});

it('requires a title when creating a post', function () {
    $this->actingAs(user())
        ->post('/dashboard', ['description' => 'No title here'])
        ->assertSessionHasErrors('title');
});

it('allows the owner to update a post', function () {
    $author = user();
    $post = Post::factory()->create(['user_id' => $author->id]);

    $this->actingAs($author)->put('/dashboard/'.$post->id, [
        'title' => 'Updated title',
        'description' => 'Updated content',
    ])->assertRedirect('/dashboard');

    expect($post->fresh()->title)->toBe('Updated title');
});

it('forbids updating another user\'s post', function () {
    $owner = user();
    $other = user();
    $post = Post::factory()->create(['user_id' => $owner->id]);

    $this->actingAs($other)
        ->put('/dashboard/'.$post->id, ['title' => 'Hacked', 'description' => 'nope'])
        ->assertForbidden();
});

it('allows the owner to delete a post', function () {
    $author = user();
    $post = Post::factory()->create(['user_id' => $author->id]);

    $this->actingAs($author)->delete('/dashboard/'.$post->id)->assertRedirect('/dashboard');
    $this->assertDatabaseMissing('posts', ['id' => $post->id]);
});

it('forbids deleting another user\'s post', function () {
    $owner = user();
    $other = user();
    $post = Post::factory()->create(['user_id' => $owner->id]);

    $this->actingAs($other)->delete('/dashboard/'.$post->id)->assertForbidden();
    $this->assertDatabaseHas('posts', ['id' => $post->id]);
});

it('increments the report counter on a post', function () {
    $author = user();
    $post = Post::factory()->create(['user_id' => $author->id]);

    $this->actingAs(user())
        ->put('/dashboard/'.$post->id.'/report')
        ->assertRedirect('/dashboard');

    expect($post->fresh()->report_count)->toBe(1);
});
