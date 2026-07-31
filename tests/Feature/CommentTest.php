<?php

use App\Models\Comment;
use App\Models\Post;

it('creates a comment on a post', function () {
    $author = user(['solde' => 0]);
    $commenter = user(['solde' => 0]);
    $post = Post::factory()->create(['user_id' => $author->id]);

    $this->actingAs($commenter)->post('/dashboard/'.$post->id, [
        'description' => 'Nice post!',
    ])->assertRedirect();

    $this->assertDatabaseHas('comments', [
        'post_id' => $post->id,
        'user_id' => $commenter->id,
        'description' => 'Nice post!',
    ]);

    expect($author->fresh()->solde)->toBe(2.0);
    expect($commenter->fresh()->solde)->toBe(1.0);
});

it('requires a description when commenting', function () {
    $author = user();
    $post = Post::factory()->create(['user_id' => $author->id]);

    $this->actingAs(user())
        ->post('/dashboard/'.$post->id, [])
        ->assertSessionHasErrors('description');
});

it('lets the comment author delete their comment', function () {
    $author = user();
    $commenter = user();
    $post = Post::factory()->create(['user_id' => $author->id]);
    $comment = Comment::factory()->create(['post_id' => $post->id, 'user_id' => $commenter->id]);

    $this->actingAs($commenter)
        ->delete('/dashboard/comment/'.$comment->id)
        ->assertRedirect();

    $this->assertDatabaseMissing('comments', ['id' => $comment->id]);
});

it('lets the post owner delete any comment on their post', function () {
    $author = user();
    $commenter = user();
    $post = Post::factory()->create(['user_id' => $author->id]);
    $comment = Comment::factory()->create(['post_id' => $post->id, 'user_id' => $commenter->id]);

    $this->actingAs($author)
        ->delete('/dashboard/comment/'.$comment->id)
        ->assertRedirect();

    $this->assertDatabaseMissing('comments', ['id' => $comment->id]);
});

it('forbids a third party from deleting a comment', function () {
    $author = user();
    $commenter = user();
    $third = user();
    $post = Post::factory()->create(['user_id' => $author->id]);
    $comment = Comment::factory()->create(['post_id' => $post->id, 'user_id' => $commenter->id]);

    $this->actingAs($third)
        ->delete('/dashboard/comment/'.$comment->id)
        ->assertForbidden();

    $this->assertDatabaseHas('comments', ['id' => $comment->id]);
});
