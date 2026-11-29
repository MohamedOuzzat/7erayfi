<?php

use App\Models\Category;
use App\Models\Product;

it('shows the products page', function () {
    $this->actingAs(user())->get('/products')->assertStatus(200);
});

it('creates a product and rewards the author', function () {
    $author = user(['solde' => 0]);
    $category = Category::create(['name' => 'Artisanat']);

    $this->actingAs($author)->post('/products', [
        'name' => 'Vase en terre cuite',
        'price' => 150,
        'description' => 'Fait main',
        'category_id' => $category->id,
    ])->assertRedirect('/products');

    $this->assertDatabaseHas('products', ['name' => 'Vase en terre cuite', 'user_id' => $author->id]);
    expect($author->fresh()->solde)->toBe(2.0);
});

it('requires a name and price when creating a product', function () {
    $this->actingAs(user())
        ->post('/products', ['description' => 'no name no price'])
        ->assertSessionHasErrors(['name', 'price', 'category_id']);
});

it('sells a product when the buyer has enough balance', function () {
    $seller = user(['solde' => 0]);
    $buyer = user(['solde' => 500]);
    $category = Category::create(['name' => 'Artisanat']);
    $product = Product::factory()->create(['user_id' => $seller->id, 'category_id' => $category->id, 'price' => 200, 'status' => 'disponible']);

    $this->actingAs($buyer)
        ->put('/products/'.$product->id.'/achete')
        ->assertRedirect('/products');

    expect($product->fresh()->status)->toBe('vendu');
    expect($product->fresh()->user_id)->toBe($buyer->id);
    expect($seller->fresh()->solde)->toBe(200.0);
    expect($buyer->fresh()->solde)->toBe(300.0);
});

it('blocks the purchase when the buyer has insufficient balance', function () {
    $seller = user(['solde' => 0]);
    $buyer = user(['solde' => 50]);
    $category = Category::create(['name' => 'Artisanat']);
    $product = Product::factory()->create(['user_id' => $seller->id, 'category_id' => $category->id, 'price' => 200, 'status' => 'disponible']);

    $this->actingAs($buyer)
        ->put('/products/'.$product->id.'/achete')
        ->assertRedirect('/products')
        ->assertSessionHas('error');

    expect($product->fresh()->status)->toBe('disponible');
    expect($buyer->fresh()->solde)->toBe(50.0);
});

it('marks a sold product as available again', function () {
    $seller = user();
    $category = Category::create(['name' => 'Artisanat']);
    $product = Product::factory()->create(['user_id' => $seller->id, 'category_id' => $category->id, 'status' => 'vendu']);

    $this->actingAs($seller)
        ->put('/products/'.$product->id.'/vendu')
        ->assertRedirect(route('myProduct'));

    expect($product->fresh()->status)->toBe('disponible');
});
