<?php

namespace App\Http\Resources;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Product
 */
class ProductResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = $request->user();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'price' => (float) $this->price,
            'photo_url' => $this->photoUrl(),
            'status' => $this->status?->value,
            'status_label' => $this->status?->label(),
            'seller' => UserSummaryResource::make($this->whenLoaded('seller')),
            'category' => $this->whenLoaded('category', fn () => $this->category === null
                ? null
                : new CategoryResource($this->category)),
            'can_buy' => $viewer !== null
                && (int) $this->user_id !== (int) $viewer->id
                && $this->status?->value === \App\Enums\ProductStatus::Available->value,
            'can_manage' => $viewer !== null && (
                (int) $this->user_id === (int) $viewer->id || $viewer->isAdmin()
            ),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}