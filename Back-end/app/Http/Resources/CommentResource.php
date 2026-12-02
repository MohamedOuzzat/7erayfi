<?php

namespace App\Http\Resources;

use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Comment
 */
class CommentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = $request->user();

        return [
            'id' => $this->id,
            'description' => $this->description,
            'author' => UserSummaryResource::make($this->whenLoaded('user')),
            'post_id' => $this->post_id,
            'can_delete' => $viewer !== null && (
                (int) $this->user_id === (int) $viewer->id
                || (int) $this->post?->user_id === (int) $viewer->id
            ),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}