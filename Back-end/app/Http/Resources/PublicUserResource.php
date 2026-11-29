<?php

namespace App\Http\Resources;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Another member's public profile. Deliberately omits email, phone, balance and
 * moderation state.
 *
 * @mixin User
 */
class PublicUserResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'avatar_url' => $this->avatarUrl(),
            'initials' => $this->initials(),
            'status' => $this->status?->value,
            'status_label' => $this->status?->label(),
            'localisation' => $this->localisation,
            'biographie' => $this->biographie,
            'created_at' => $this->created_at?->toIso8601String(),
            'stats' => [
                'posts' => (int) $this->posts_count,
                'products' => (int) $this->products_count,
                'offers' => (int) $this->offers_count,
                'cours' => (int) $this->cours_count,
                'vues' => $this->vues,
            ],
        ];
    }
}