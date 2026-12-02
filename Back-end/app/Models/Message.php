<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends Model
{
    use HasFactory;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'message',
        'receiver_id',
    ];

    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    public function receiver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    /**
     * The pairwise thread between two users. Replaces the OR-chain in
     * `ChatController::getMessages`, which could not use an index.
     *
     * @param  Builder<Message>  $query
     * @return Builder<Message>
     */
    public function scopeThread(Builder $query, User $viewer, User $other): Builder
    {
        return $query->where(function (Builder $q) use ($viewer, $other): void {
            $q->where(fn (Builder $a) => $a
                ->where('sender_id', $viewer->getKey())
                ->where('receiver_id', $other->getKey()))
                ->orWhere(fn (Builder $b) => $b
                    ->where('sender_id', $other->getKey())
                    ->where('receiver_id', $viewer->getKey()));
        });
    }

    /**
     * Newest first — the API paginates with `cursorPaginate` and the frontend
     * renders the result reversed.
     *
     * @param  Builder<Message>  $query
     * @return Builder<Message>
     */
    public function scopeLatestFirst(Builder $query): Builder
    {
        return $query->orderByDesc('created_at')->orderByDesc('id');
    }
}