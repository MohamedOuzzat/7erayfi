<?php

namespace App\Http\Resources;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Category
 */
class CategoryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $split = $this->splitName();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'label' => $split['label'],
            'emoji' => $split['emoji'],
            'slug' => $this->slug(),
        ];
    }
}