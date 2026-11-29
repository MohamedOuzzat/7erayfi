<?php

use App\Models\Message;

it('shows the chat page', function () {
    $this->actingAs(user())->get('/chat')->assertStatus(200);
});

it('sends a message between two users', function () {
    $sender = user();
    $receiver = user();

    $response = $this->actingAs($sender)->postJson('/send-message', [
        'receiver_id' => $receiver->id,
        'message' => 'Hello there',
    ]);

    $response->assertOk()->assertJson(['success' => true]);

    $this->assertDatabaseHas('messages', [
        'sender_id' => $sender->id,
        'receiver_id' => $receiver->id,
        'message' => 'Hello there',
    ]);
});

it('validates the message when sending', function () {
    $sender = user();
    $receiver = user();

    $this->actingAs($sender)
        ->postJson('/send-message', ['receiver_id' => $receiver->id, 'message' => ''])
        ->assertUnprocessable();
});

it('validates the receiver when sending', function () {
    $this->actingAs(user())
        ->postJson('/send-message', ['receiver_id' => 99999, 'message' => 'hello'])
        ->assertUnprocessable();
});

it('returns only the conversation between two users', function () {
    $sender = user();
    $receiver = user();
    $stranger = user();

    Message::create(['sender_id' => $sender->id, 'receiver_id' => $receiver->id, 'message' => 'hello']);
    Message::create(['sender_id' => $receiver->id, 'receiver_id' => $sender->id, 'message' => 'hi back']);
    Message::create(['sender_id' => $stranger->id, 'receiver_id' => $sender->id, 'message' => 'not relevant']);

    $response = $this->actingAs($sender)->getJson('/messages/'.$receiver->id);

    $response->assertOk()->assertJsonCount(2);
});
