<?php

namespace App\Providers;

use App\Enums\RoleName;
use App\Models\User;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        $this->configureRateLimiting();
    }

    /**
     * The endpoint the Next.js BFF layer proxies to.
     */
    protected function configureRateLimiting(): void
    {
        $byUser = fn (Request $request) => $request->user()?->id ?: $request->ip();

        RateLimiter::for('api', fn (Request $request) => Limit::perMinute(120)->by($byUser($request)));

        RateLimiter::for('login', fn (Request $request) => Limit::perMinute(5)
            ->by($request->ip().'|'.strtolower((string) $request->input('email'))));

        RateLimiter::for('register', fn (Request $request) => Limit::perMinute(3)->by($request->ip()));

        // Token minting for the BFF: a leaked password must not yield unlimited sessions.
        RateLimiter::for('token', fn (Request $request) => Limit::perMinute(10)->by($request->ip()));

        RateLimiter::for('messages', fn (Request $request) => Limit::perMinute(30)->by($byUser($request)));

        RateLimiter::for('reports', fn (Request $request) => Limit::perMinute(10)->by($byUser($request)));

        RateLimiter::for('google', fn (Request $request) => Limit::perMinute(10)->by($request->ip()));
    }
}