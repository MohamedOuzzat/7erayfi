<?php

namespace App\Http\Controllers\Api;

use App\Events\MessageSent;
use App\Http\Controllers\Controller;
use App\Http\Resources\MessageResource;
use App\Http\Resources\PublicUserResource;
use App\Http\Requests\SendMessageRequest;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class MessageController extends Controller
{
    /**
     * The conversation list.
     *
     * The old `getMessages()` ran an unfiltered `GROUP BY` over the entire
     * table on every poll. This scopes the grouping to the viewer's own
     * threads and returns the partner plus the last line of each.
     */
    public function threads(Request $request): JsonResponse
    {
        $viewerId = $request->user()->getKey();

        $threads = DB::table('messages')
            ->selectRaw('IF(sender_id = ?, receiver_id, sender_id) as partner_id, MAX(id) as last_id', [$viewerId])
            ->where(fn ($q) => $q->where('sender_id', $viewerId)->orWhere('receiver_id', $viewerId))
            ->groupBy('partner_id')
            ->orderByDesc('last_id')
            ->limit(50)
            ->get();

        $partners = User::query()
            ->whereIn('id', $threads->pluck('partner_id'))
            ->get()
            ->keyBy('id');

        $lastMessages = Message::query()
            ->whereIn('id', $threads->pluck('last_id'))
            ->with(['sender:id,name,profile_photo,status,localisation', 'receiver:id,name,profile_photo,status,localisation'])
            ->get()
            ->keyBy('id');

        $data = $threads->map(function ($thread) use ($partners, $lastMessages) {
            $partner = $partners->get($thread->partner_id);
            $message = $lastMessages->get($thread->last_id);

            if ($partner === null || $message === null) {
                return null;
            }

            return [
                'partner' => (new PublicUserResource($partner))->resolve(),
                'last_message' => (new MessageResource($message))->resolve(),
            ];
        })->filter()->values();

        return response()->json(['data' => $data]);
    }

    /**
     * One thread, newest-first and cursor paginated. The frontend renders the
     * page reversed so the newest message sits at the bottom.
     */
    public function show(Request $request, User $user): AnonymousResourceCollection
    {
        $messages = Message::query()
            ->thread($request->user(), $user)
            ->latestFirst()
            ->cursorPaginate(min(max($request->integer('per_page', 30), 1), 100));

        return MessageResource::collection($messages);
    }

    /**
     * `receiver_id` is validated by `SendMessageRequest`: it must exist, must be
     * an active account, and must not be the sender. The old `ChatRequest` only
     * checked that it was "not empty", which happily accepted `0`.
     */
    public function store(SendMessageRequest $request): JsonResponse
    {
        $sender = $request->user();

        $message = DB::transaction(function () use ($request, $sender) {
            $message = Message::create([
                'message' => $request->validated('message'),
                'sender_id' => $sender->getKey(),
                'receiver_id' => (int) $request->validated('receiver_id'),
            ]);

            $sender->update(['isOnline' => true]);

            return $message;
        });

        $message->load([
            'sender:id,name,profile_photo,status,localisation',
            'receiver:id,name,profile_photo,status,localisation',
        ]);

        // Both devices receive this through the private channel, so the
        // frontend does not have to poll.
        broadcast(new MessageSent($message));

        return response()->json([
            'message' => 'Sent.',
            'data' => (new MessageResource($message))->resolve(),
        ], 201);
    }

    /**
     * Deleting a message was previously reachable by anyone who guessed an id.
     */
    public function destroy(Request $request, Message $message): JsonResponse
    {
        abort_unless(
            $message->sender_id === $request->user()->id || $request->user()->isAdmin(),
            403,
            'You can only delete your own messages.',
        );

        $message->delete();

        return response()->json(['message' => 'Message deleted.']);
    }

    /**
     * Presence heartbeat for the chat header's "online" dot.
     */
    public function presence(Request $request): JsonResponse
    {
        $request->user()->update(['isOnline' => true]);

        return response()->json(['online' => true]);
    }

    /**
     * Flips the viewer's own presence flag off. Separate from `logout` because
     * a member can close the tab without signing out.
     */
    public function away(Request $request): JsonResponse
    {
        $request->user()->update(['isOnline' => false]);

        return response()->json(['online' => false]);
    }
}