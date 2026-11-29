<?php

use App\Models\Category;
use App\Models\Offer;

it('shows the offers page', function () {
    $this->actingAs(user())->get('/offer')->assertStatus(200);
});

it('creates an offer and rewards the author', function () {
    $author = user(['solde' => 0]);
    $category = Category::create(['name' => 'Artisanat']);

    $this->actingAs($author)->post('/offer', [
        'title' => 'Stage en menuiserie',
        'description' => 'Apprentissage du bois',
        'category_id' => $category->id,
        'start_date' => now()->toDateString(),
        'end_date' => now()->addMonth()->toDateString(),
        'salaire' => 3000,
        'ville' => 'Fes',
    ])->assertRedirect('/offer');

    $this->assertDatabaseHas('offers', ['title' => 'Stage en menuiserie', 'user_id' => $author->id]);
    expect($author->fresh()->solde)->toBe(15.0);
});

it('requires a title when creating an offer', function () {
    $this->actingAs(user())
        ->post('/offer', ['description' => 'No title'])
        ->assertSessionHasErrors('title');
});

it('allows the owner to update an offer', function () {
    $author = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $author->id, 'category_id' => $category->id]);

    $this->actingAs($author)->put('/offer/'.$offer->id, [
        'title' => 'Updated offer',
        'category_id' => $category->id,
    ])->assertRedirect('/offer');

    expect($offer->fresh()->title)->toBe('Updated offer');
});

it('forbids updating another user\'s offer', function () {
    $owner = user();
    $other = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $owner->id, 'category_id' => $category->id]);

    $this->actingAs($other)
        ->put('/offer/'.$offer->id, ['title' => 'Hacked', 'category_id' => $category->id])
        ->assertForbidden();
});

it('allows the owner to delete an offer', function () {
    $author = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $author->id, 'category_id' => $category->id]);

    $this->actingAs($author)->delete('/offer/'.$offer->id)->assertRedirect('/offer');
    $this->assertDatabaseMissing('offers', ['id' => $offer->id]);
});

it('forbids deleting another user\'s offer', function () {
    $owner = user();
    $other = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $owner->id, 'category_id' => $category->id]);

    $this->actingAs($other)->delete('/offer/'.$offer->id)->assertForbidden();
    $this->assertDatabaseHas('offers', ['id' => $offer->id]);
});
