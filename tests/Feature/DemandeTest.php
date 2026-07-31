<?php

use App\Models\Category;
use App\Models\Demande;
use App\Models\Offer;

it('shows the demands page', function () {
    $this->actingAs(user())->get('/demand')->assertStatus(200);
});

it('creates a demande and rewards the sender', function () {
    $sender = user(['solde' => 0]);
    $receiver = user();
    $offerer = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $offerer->id, 'category_id' => $category->id]);

    $this->actingAs($sender)
        ->post("/offer/{$offer->id}/{$sender->id}/{$receiver->id}")
        ->assertRedirect('/offer');

    $this->assertDatabaseHas('demandes', [
        'offer_id' => $offer->id,
        'sender_id' => $sender->id,
        'receiver_id' => $receiver->id,
    ]);

    expect($sender->fresh()->solde)->toBe(4.0);
});

it('lets the sender delete a demande', function () {
    $sender = user();
    $receiver = user();
    $offerer = user();
    $category = Category::create(['name' => 'Artisanat']);
    $offer = Offer::factory()->create(['user_id' => $offerer->id, 'category_id' => $category->id]);
    $demande = Demande::create([
        'offer_id' => $offer->id,
        'sender_id' => $sender->id,
        'receiver_id' => $receiver->id,
    ]);

    $this->actingAs($sender)
        ->delete('/demand/'.$demande->id)
        ->assertRedirect('/demand');

    $this->assertDatabaseMissing('demandes', ['id' => $demande->id]);
});
