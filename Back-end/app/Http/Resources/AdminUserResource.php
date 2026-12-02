<?php

namespace App\Http\Resources;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Admin listing of a member. Exposes the moderation fields the admin UI needs.
 *
 * @mixin User
 */
class AdminUserResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone_number' => $this->phone_number,
            'localisation' => $this->localisation,
            'avatar_url' => $this->avatarUrl(),
            'initials' => $this->initials(),
            'status' => $this->status?->value,
            'role' => $this->role?->status?->value,
            'is_admin' => $this->isAdmin(),
            'condition' => $this->condition?->value,
            'is_blocked' => $this->isBlocked(),
            'solde' => (float) $this->solde,
            'posts_count' => (int) ($this->posts_count ?? 0),
            'products_count' => (int) ($this->products_count ?? 0),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}