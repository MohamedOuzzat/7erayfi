<?php

namespace App\Http\Resources;

use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * The single canonical shape for a chat message.
 *
 * The old `ChatController` broadcast one shape on `MessageSent` and returned a
 * different one from the HTTP response, so the sender's optimistic append and
 * the echoed broadcast produced two different objects for the same message.
 *
 * @mixin Message
 */
class MessageResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = $request->user();

        return [
            'id' => $this->id,
            'message' => $this->message,
            'sender_id' => (int) $this->sender_id,
            'receiver_id' => (int) $this->receiver_id,
            'sender' => UserSummaryResource::make($this->whenLoaded('sender')),
            'is_mine' => $viewer !== null && (int) $this->sender_id === (int) $viewer->id,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}