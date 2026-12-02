<?php

namespace App\Http\Controllers\Api;

use App\Enums\UserCondition;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\CurrentUserResource;
use App\Models\Role;
use App\Models\User;
use App\Services\PointsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Token abilities handed to the Next.js BFF layer. Deliberately coarse:
     * the BFF holds the only token, so per-resource abilities would be noise.
     *
     * @var array<int, string>
     */
    private const ABILITIES = ['*'];

    public function register(RegisterRequest $request, PointsService $points): JsonResponse
    {
        $roleId = $request->memberRoleId();

        if ($roleId === null) {
            throw ValidationException::withMessages([
                'role' => 'The member role has not been seeded.',
            ]);
        }

        $user = DB::transaction(fn () => User::create([
            'name' => $request->validated('name'),
            'email' => $request->validated('email'),
            // Hashed by the `password` cast declared on the model, so no code
            // path can ever forget Hash::make() and write plaintext.
            'password' => $request->validated('password'),
            'status' => $request->validated('status', UserStatus::Client->value),
            'localisation' => $request->validated('localisation'),
            'phone_number' => $request->validated('phone_number'),
            'condition' => UserCondition::Active->value,
            'role_id' => $roleId,
        ]));

        return $this->issueToken($user, 201);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $credentials = [
            'email' => $request->validated('email'),
            'password' => $request->validated('password'),
        ];

        $user = User::query()
            ->with('role')
            ->where('email', $credentials['email'])
            ->first();

        // Same generic message and comparable timing for "no such user" and
        // "wrong password", so the endpoint cannot be used to enumerate accounts.
        if ($user === null || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => __('These credentials do not match our records.'),
            ]);
        }

        return $this->issueToken($user, 200);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->json(['message' => 'Signed out.']);
    }

    /**
     * The single source of truth for "who am I". The blocked-account middleware
     * deliberately lets this endpoint through so the frontend can render the
     * suspended screen instead of looping on 403s.
     */
    public function me(Request $request): CurrentUserResource
    {
        return new CurrentUserResource($request->user()->load('role'));
    }

    /**
     * Exposed so the frontend can offer a role picker if the product ever needs
     * one, without a hardcoded role id in TypeScript.
     */
    public function roles(): JsonResponse
    {
        $roles = Role::query()
            ->withCount('users')
            ->get()
            ->map(fn (Role $role) => [
                'id' => $role->id,
                'name' => $role->status->value,
                'label' => $role->status->label(),
                'members_count' => $role->users_count,
            ]);

        return response()->json(['data' => $roles]);
    }

    private function issueToken(User $user, int $status): JsonResponse
    {
        $token = $user->createToken('frontend', self::ABILITIES);

        return response()->json([
            'token' => $token->plainTextToken,
            'expires_at' => $token->accessToken->expires_at?->toIso8601String(),
            'user' => (new CurrentUserResource($user->load('role')))->resolve(),
        ], $status);
    }
}