<?php

namespace App\Http\Middleware;

use App\Enums\RoleName;
use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Refuses non-admin members on /api/* routes.
 *
 * The original middleware returned `redirect(route('post.index'))`, which a JSON
 * client cannot interpret, and read `auth()->user()` without a null guard.
 */
class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user === null || $user->role?->status !== RoleName::Admin) {
            return new JsonResponse([
                'message' => 'Administrator access required.',
                'error_code' => 'auth.admin_required',
            ], 403);
        }

        return $next($request);
    }
}