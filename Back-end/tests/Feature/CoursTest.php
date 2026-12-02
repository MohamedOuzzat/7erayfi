<?php

use App\Models\Category;
use App\Models\Cours;

it('shows the cours page', function () {
    $this->actingAs(user())->get('/cours')->assertStatus(200);
});

it('creates a cours and rewards the author', function () {
    $author = user(['solde' => 0]);
    $category = Category::create(['name' => 'Artisanat']);

    $this->actingAs($author)->post('/cours', [
        'title' => 'Initiation a la poterie',
        'article' => 'Contenu du cours',
        'category_id' => $category->id,
    ])->assertRedirect('/cours');

    $this->assertDatabaseHas('cours', ['title' => 'Initiation a la poterie', 'user_id' => $author->id]);
    expect($author->fresh()->solde)->toBe(10.0);
});

it('requires a category when creating a cours', function () {
    $this->actingAs(user())
        ->post('/cours', ['title' => 'No category', 'article' => 'test'])
        ->assertSessionHasErrors('category_id');
});

it('shows the cours details', function () {
    $author = user();
    $category = Category::create(['name' => 'Artisanat']);
    $cours = Cours::factory()->create(['user_id' => $author->id, 'category_id' => $category->id]);

    $this->actingAs(user())->get('/cours/'.$cours->id)->assertStatus(200);
});
