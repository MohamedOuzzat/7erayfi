<?php

namespace App\Http\Resources;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Full profile of the *authenticated* member, returned by `GET /api/me`.
 *
 * `@mixin User
 */
class CurrentUserResource extends JsonResource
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
            'biographie' => $this->biographie,
            'avatar_url' => $this->avatarUrl(),
            'initials' => $this->initials(),
            'status' => $this->status?->value,
            'status_label' => $this->status?->label(),
            'role' => $this->role?->status?->value,
            'is_admin' => $this->isAdmin(),
            'condition' => $this->condition?->value,
            'is_blocked' => $this->isBlocked(),
            'solde' => (float) $this->solde,
            'vues' => $this->vues,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}