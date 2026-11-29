<?php

namespace App\Http\Resources;

use App\Enums\DemandeStatus;
use App\Models\Demande;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Demande
 */
class DemandeResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = $request->user();
        $isReceiver = $viewer !== null && (int) $this->receiver_id === (int) $viewer->id;

        return [
            'id' => $this->id,
            'message' => $this->message,
            'status' => $this->status?->value,
            'status_label' => $this->status?->label(),
            'is_terminal' => (bool) $this->status?->isTerminal(),
            'offer' => $this->whenLoaded('offer', fn () => $this->offer === null
                ? null
                : [
                    'id' => $this->offer->id,
                    'title' => $this->offer->title,
                    'ville' => $this->offer->ville,
                ]),
            'sender' => UserSummaryResource::make($this->whenLoaded('sender')),
            'receiver' => UserSummaryResource::make($this->whenLoaded('receiver')),
            // The UI only ever offers the transitions the current viewer may
            // actually perform; the endpoint re-checks them server-side.
            'available_transitions' => $this->availableTransitions($isReceiver),
            'responded_at' => $this->responded_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function availableTransitions(bool $isReceiver): array
    {
        $status = $this->status;

        if (! $status instanceof DemandeStatus) {
            return [];
        }

        $targets = $isReceiver ? $status->transitionsForReceiver() : $status->transitionsForSender();

        return array_map(fn (DemandeStatus $s) => $s->value, $targets);
    }
}