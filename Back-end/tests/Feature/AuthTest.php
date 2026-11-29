<?php

it('shows the login page', function () {
    $this->get('/login')->assertStatus(200);
});

it('shows the sign up page', function () {
    $this->get('/signUp')->assertStatus(200);
});

it('registers a new user', function () {
    $this->post('/signUp', [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertRedirect('/dashboard');

    $this->assertDatabaseHas('users', ['email' => 'john@example.com']);
    $this->assertAuthenticated();
});

it('requires password confirmation on registration', function () {
    $this->post('/signUp', [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'password' => 'password123',
    ])->assertSessionHasErrors('password');

    $this->assertDatabaseCount('users', 0);
});

it('rejects duplicate emails on registration', function () {
    user(['email' => 'taken@example.com']);

    $this->post('/signUp', [
        'name' => 'John Doe',
        'email' => 'taken@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertSessionHasErrors('email');
});

it('logs an existing user in', function () {
    user(['email' => 'login@example.com', 'password' => bcrypt('password123')]);

    $this->post('/login', [
        'email' => 'login@example.com',
        'password' => 'password123',
    ])->assertRedirect('/dashboard');

    $this->assertAuthenticated();
});

it('rejects invalid credentials', function () {
    user(['email' => 'login@example.com', 'password' => bcrypt('password123')]);

    $this->post('/login', [
        'email' => 'login@example.com',
        'password' => 'wrong-password',
    ])->assertSessionHasErrors('email');

    $this->assertGuest();
});

it('logs the user out', function () {
    $this->actingAs(user())->post('/signOut')->assertRedirect('/login');
    $this->assertGuest();
});

it('redirects blocked users to the blocked page', function () {
    $this->actingAs(user(['condition' => 'blocke']))
        ->get('/dashboard')
        ->assertRedirect('/blocke');
});
