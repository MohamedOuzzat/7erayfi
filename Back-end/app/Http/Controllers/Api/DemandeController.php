<?php

namespace App\Http\Controllers\Api;

use App\Enums\DemandeStatus;
use App\Enums\OfferStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreDemandeRequest;
use App\Http\Requests\UpdateDemandeRequest;
use App\Http\Resources\DemandeResource;
use App\Models\Demande;
use App\Models\Offer;
use App\Services\PointsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class DemandeController extends Controller
{
    /**
     * `?box=sent|received` replaces the two collections the old view received.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $user = $request->user();

        $box = $request->query('box', 'received');

        $statuses = DemandeStatus::parseMany((array) $request->query('status', []));

        $demandes = Demande::query()
            ->detailed()
            ->when($box === 'sent', fn ($q) => $q->sentTo($user), fn ($q) => $q->receivedBy($user))
            ->when($statuses !== [], fn ($q) => $q->withStatus($statuses))
            ->when($request->boolean('open'), fn ($q) => $q->open())
            ->latest('id')
            ->paginate(min(max($request->integer('per_page', 15), 1), 50))
            ->withQueryString();

        return DemandeResource::collection($demandes);
    }

    /**
     * Both the applicant and the employer are derived server-side. The previous
     * route accepted `sender_id` and `receiver_id` as path parameters and never
     * checked them against the session.
     */
    public function store(StoreDemandeRequest $request, Offer $offer): DemandeResource
    {
        $applicant = $request->user();

        abort_if((int) $offer->user_id === (int) $applicant->id, 422, 'You cannot apply to your own offer.');
        abort_if($offer->isExpired() || $offer->status !== OfferStatus::Available, 409, 'This offer is no longer accepting applications.');

        $demande = DB::transaction(function () use ($request, $offer, $applicant) {
            // One live application per member per offer.
            $existing = Demande::query()
                ->where('offer_id', $offer->id)
                ->where('sender_id', $applicant->id)
                ->open()
                ->lockForUpdate()
                ->first();

            if ($existing !== null) {
                return $existing;
            }

            $demande = Demande::create([
                'offer_id' => $offer->id,
                'sender_id' => $applicant->id,
                'receiver_id' => $offer->user_id,
                'message' => $request->validated('message'),
                'status' => DemandeStatus::Pending->value,
            ]);

            $applicant->increment('solde', PointsService::DEMANDE_SENT);

            return $demande;
        });

        return new DemandeResource(
            $demande->load(['offer:id,title,ville,user_id,status', 'sender', 'receiver'])
        );
    }

    public function show(Demande $demande): DemandeResource
    {
        $this->authorize('view', $demande);

        return new DemandeResource($demande->load(['offer', 'sender', 'receiver']));
    }

    /**
     * Drives the lifecycle defined in {@see DemandeStatus}. Neither endpoint
     * existed before: the "Refuser" button in the Blade view had no route at all.
     */
    public function update(UpdateDemandeRequest $request, Demande $demande): DemandeResource
    {
        $target = DemandeStatus::from($request->validated('status'));
        $viewerIsReceiver = (int) $demande->receiver_id === (int) $request->user()->id;

        if ($viewerIsReceiver) {
            abort_unless(
                $demande->status->receiverCanTransitionTo($target),
                409,
                'That change is not available from the current status.',
            );
        } else {
            abort_unless($viewerIsSender($demande, $request), 403);
            abort_unless(
                $demande->status->senderCanTransitionTo($target),
                409,
                'That change is not available from the current status.',
            );
        }

        $demande->update([
            'status' => $target->value,
            'responded_at' => now(),
        ]);

        return new DemandeResource($demande->fresh(['offer', 'sender', 'receiver']));
    }

    public function destroy(Request $request, Demande $demande): JsonResponse
    {
        abort_unless(
            $viewerIsSender($demande, $request) || $request->user()->isAdmin(),
            403,
            'Only the applicant can withdraw an application.',
        );

        $demande->delete();

        return response()->json(['message' => 'Application withdrawn.']);
    }

    private function viewerIsSender(Demande $demande, Request $request): bool
    {
        return (int) $demande->sender_id === (int) $request->user()->id;
    }
}