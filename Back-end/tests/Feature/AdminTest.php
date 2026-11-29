<?php

use App\Models\Category;

it('redirects regular users away from the network page', function () {
    $this->actingAs(user())->get('/network')->assertRedirect('/dashboard');
});

it('shows the network page to an admin', function () {
    $this->actingAs(admin())->get('/network')->assertStatus(200);
});

it('blocks a user', function () {
    $target = user(['condition' => 'deblocke']);

    $this->actingAs(admin())
        ->put('/network/'.$target->id.'/users')
        ->assertRedirect('/network');

    expect($target->fresh()->condition)->toBe('blocke');
});

it('unblocks a user', function () {
    $target = user(['condition' => 'blocke']);

    $this->actingAs(admin())
        ->put('/network/'.$target->id)
        ->assertRedirect('/network');

    expect($target->fresh()->condition)->toBe('deblocke');
});

it('lets an admin create a category', function () {
    $this->actingAs(admin())
        ->post('/category', ['name' => 'Broderie'])
        ->assertRedirect('/category');

    $this->assertDatabaseHas('categories', ['name' => 'Broderie']);
});

it('redirects regular users away from creating categories', function () {
    $this->actingAs(user())
        ->post('/category', ['name' => 'Broderie'])
        ->assertRedirect('/dashboard');

    $this->assertDatabaseCount('categories', 0);
});

it('lets an admin update a category', function () {
    $category = Category::create(['name' => 'Broderie']);

    $this->actingAs(admin())
        ->put('/category/'.$category->id, ['name' => 'Tapisserie'])
        ->assertRedirect('/category');

    expect($category->fresh()->name)->toBe('Tapisserie');
});

it('lets an admin delete a category', function () {
    $category = Category::create(['name' => 'Broderie']);

    $this->actingAs(admin())
        ->delete('/category/'.$category->id)
        ->assertRedirect('/category');

    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
});
