<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Resources\CurrentUserResource;
use App\Http\Resources\PublicUserResource;
use App\Models\User;
use App\Services\MediaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function update(UpdateProfileRequest $request, MediaService $media): CurrentUserResource
    {
        $user = $request->user();
        $data = $request->safe()->except('profile_photo');

        if ($request->hasFile('profile_photo')) {
            $data['profile_photo'] = $media->replace(
                $request->file('profile_photo'),
                'avatars',
                $user->profile_photo,
            );
        }

        $user->fill($data)->save();

        return new CurrentUserResource($user->fresh('role'));
    }

    /**
     * Another member's public profile.
     */
    public function show(User $user): PublicUserResource
    {
        return new PublicUserResource(
            $user->loadCount(['posts', 'products', 'offers', 'cours'])
        );
    }

    /**
     * `GET /api/users/{id}` used to increment `vues` as a side effect of being
     * read. It is now an explicit, idempotent, non-blocking endpoint, and the
     * viewer is never counted against their own profile.
     */
    public function registerVisit(Request $request, User $user): JsonResponse
    {
        if ((int) $user->getKey() !== (int) $request->user()->getKey()) {
            $user->increment('vues');
        }

        return response()->json(['vues' => $user->fresh()->vues]);
    }
}