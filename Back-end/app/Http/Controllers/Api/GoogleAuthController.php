<?php

namespace App\Http\Controllers\Api;

use App\Enums\UserCondition;
use App\Enums\RoleName;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\CurrentUserResource;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Laravel\Socialite\Contracts\User as SocialiteUser;
use Laravel\Socialite\Facades\Socialite;

/**
 * Google sign-in for the Next.js frontend.
 *
 * The OAuth *code* is exchanged server-side here, and only a Sanctum token
 * leaves this endpoint. The Next.js BFF stores that token in an httpOnly cookie
 * and redirects the browser itself, so the token never appears in a URL, in the
 * browser history, or in a `Referer` header.
 */
class GoogleAuthController extends Controller
{
    /**
     * The URL the browser should be sent to in order to begin the dance.
     * Returned as JSON so the frontend can start the flow from one place.
     */
    public function redirectUrl(): JsonResponse
    {
        return response()->json([
            'url' => Socialite::driver('google')->stateless()->redirect()->getTargetUrl(),
        ]);
    }

    public function exchange(): JsonResponse
    {
        $validated = request()->validate([
            'code' => ['required', 'string', 'min:10'],
        ]);

        try {
            $googleUser = Socialite::driver('google')->stateless()->user();
        } catch (\Throwable $e) {
            report($e);

            throw ValidationException::withMessages([
                'code' => 'Google rejected the authorisation code.',
            ]);
        }

        $user = $this->resolveUser($googleUser);

        $token = $user->createToken('frontend', ['*']);

        return response()->json([
            'token' => $token->plainTextToken,
            'expires_at' => $token->accessToken->expires_at?->toIso8601String(),
            'user' => (new CurrentUserResource($user->load('role')))->resolve(),
        ]);
    }

    private function resolveUser(SocialiteUser $googleUser): User
    {
        return DB::transaction(function () use ($googleUser): User {
            // `google_id` is now UNIQUE, so a concurrent first login cannot
            // create two accounts for the same Google subject.
            $user = User::query()
                ->with('role')
                ->where('google_id', $googleUser->getId())
                ->lockForUpdate()
                ->first();

            if ($user !== null) {
                if ($googleUser->getEmail() !== null && $user->email !== $googleUser->getEmail()) {
                    $user->forceFill(['email' => $googleUser->getEmail()])->save();
                }

                return $user;
            }

            $existing = User::query()
                ->with('role')
                ->where('email', $googleUser->getEmail())
                ->lockForUpdate()
                ->first();

            if ($existing !== null) {
                $existing->update([
                    'google_id' => $googleUser->getId(),
                    'profile_photo' => $googleUser->getAvatar() ?? $existing->profile_photo,
                ]);

                return $existing;
            }

            $roleId = Role::query()->where('status', RoleName::User->value)->value('id');

            if ($roleId === null) {
                throw ValidationException::withMessages([
                    'role' => 'The member role has not been seeded.',
                ]);
            }

            return User::create([
                'google_id' => $googleUser->getId(),
                'name' => $googleUser->getName() ?: $googleUser->getNickname() ?: 'Artisan',
                'email' => $googleUser->getEmail(),
                // Google accounts authenticate by OAuth; the password column is
                // NOT NULL, so it gets an unguessable random value.
                'password' => bcrypt(bin2hex(random_bytes(32))),
                'email_verified_at' => now(),
                'profile_photo' => $googleUser->getAvatar(),
                'status' => UserStatus::Client->value,
                'condition' => UserCondition::Active->value,
                'role_id' => $roleId,
            ]);
        });
    }
}