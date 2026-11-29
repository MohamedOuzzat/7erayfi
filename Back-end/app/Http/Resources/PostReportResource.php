<?php

namespace App\Http\Resources;

use App\Models\PostReport;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * One row of the moderation queue: who reported which post, and the post's
 * current state so a moderator can act without a second request.
 *
 * @mixin PostReport
 */
class PostReportResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'reason' => $this->reason,
            'created_at' => $this->created_at?->toIso8601String(),

            'reporter' => new UserSummaryResource($this->whenLoaded('user')),

            // Both the post and its author are eager loaded by the controller,
            // so rendering a page of the queue costs a fixed number of queries.
            'post' => $this->whenLoaded('post', fn () => [
                'id' => $this->post->id,
                'title' => $this->post->title,
                'hidden' => (bool) $this->post->hidden,
                'report_count' => $this->post->report_count,
                'url' => route('api.posts.show', $this->post->id),
                'author' => new UserSummaryResource($this->post->user),
            ]),
        ];
    }
}