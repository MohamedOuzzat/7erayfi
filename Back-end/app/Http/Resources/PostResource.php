<?php

namespace App\Http\Resources;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Post
 */
class PostResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'photo_url' => $this->photoUrl(),
            'video_url' => $this->videoUrl(),
            'report_count' => $this->report_count,
            'hidden' => (bool) $this->hidden,
            'author' => UserSummaryResource::make($this->whenLoaded('user')),
            'category' => $this->whenLoaded('category', fn () => $this->category === null
                ? null
                : new CategoryResource($this->category)),
            'comments_count' => (int) ($this->comments_count ?? $this->comments()->count()),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}