<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Blocks members whose account an administrator has suspended.
 *
 * The readable endpoints (`GET /api/me`, `GET /api/notifications`) stay open so
 * the frontend can render the blocked screen instead of bouncing the member in
 * a redirect loop.
 */
class EnsureUserIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user !== null && $user->isBlocked() && ! $request->is('api/me')) {
            return new JsonResponse([
                'message' => 'Your account has been suspended.',
                'error_code' => 'account.blocked',
                'account' => [
                    'id' => $user->getKey(),
                    'name' => $user->name,
                    'condition' => $user->condition->value,
                ],
            ], 403);
        }

        return $next($request);
    }
}