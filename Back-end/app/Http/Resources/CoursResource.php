<?php

namespace App\Http\Resources;

use App\Models\Cours;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Cours
 */
class CoursResource extends JsonResource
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
            'excerpt' => \Illuminate\Support\Str::limit(strip_tags((string) $this->article), 160),
            'photo_url' => $this->photoUrl(),
            'author' => UserSummaryResource::make($this->whenLoaded('user')),
            'category' => $this->whenLoaded('category', fn () => $this->category === null
                ? null
                : new CategoryResource($this->category)),
            'can_manage' => $viewer !== null && (
                (int) $this->user_id === (int) $viewer->id || $viewer->isAdmin()
            ),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}