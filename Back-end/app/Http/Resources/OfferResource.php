<?php

namespace App\Http\Resources;

use App\Models\Offer;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Offer
 */
class OfferResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = $request->user();

        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'ville' => $this->ville,
            'salaire' => $this->salaire === null ? null : (float) $this->salaire,
            'photo_url' => $this->photoUrl(),
            'start_date' => $this->start_date?->toDateString(),
            'end_date' => $this->end_date?->toDateString(),
            'status' => $this->status?->value,
            'status_label' => $this->status?->label(),
            'is_expired' => $this->isExpired(),
            'employer' => UserSummaryResource::make($this->whenLoaded('user')),
            'category' => $this->whenLoaded('category', fn () => $this->category === null
                ? null
                : new CategoryResource($this->category)),
            'demandes_count' => (int) ($this->demandes_count ?? 0),
            'can_apply' => $viewer !== null
                && (int) $this->user_id !== (int) $viewer->id
                && $this->status?->value === \App\Enums\OfferStatus::Available->value
                && ! $this->isExpired(),
            'can_manage' => $viewer !== null && (
                (int) $this->user_id === (int) $viewer->id || $viewer->isAdmin()
            ),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}