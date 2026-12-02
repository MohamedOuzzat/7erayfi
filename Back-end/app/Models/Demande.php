<?php

namespace App\Models;

use App\Enums\DemandeStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Demande extends Model
{
    use HasFactory;

    /**
     * `sender_id`, `receiver_id` and `status` are server-owned. The previous
     * implementation took all three from the URL path, letting any member file
     * an application in someone else's name.
     *
     * @var list<string>
     */
    protected $fillable = [
        'message',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => DemandeStatus::class,
            'responded_at' => 'datetime',
        ];
    }

    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    public function receiver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    public function offer(): BelongsTo
    {
        return $this->belongsTo(Offer::class);
    }

    // -----------------------------------------------------------------
    // Scopes
    // -----------------------------------------------------------------

    /** @param  Builder<Demande>  $query */
    public function scopeSentTo(Builder $query, User $user): Builder
    {
        return $query->where('sender_id', $user->getKey());
    }

    /** @param  Builder<Demande>  $query */
    public function scopeReceivedBy(Builder $query, User $user): Builder
    {
        return $query->where('receiver_id', $user->getKey());
    }

    /**
     * @param  Builder<Demande>  $query
     * @param  array<int, DemandeStatus>  $statuses
     */
    public function scopeWithStatus(Builder $query, array $statuses): Builder
    {
        return $query->whereIn(
            'status',
            array_map(fn (DemandeStatus $s) => $s->value, $statuses)
        );
    }

    /** @param  Builder<Demande>  $query */
    public function scopeOpen(Builder $query): Builder
    {
        return $query->whereNotIn('status', [
            DemandeStatus::Completed->value,
            DemandeStatus::Refused->value,
            DemandeStatus::Cancelled->value,
        ]);
    }

    /** @param  Builder<Demande>  $query */
    public function scopeDetailed(Builder $query): Builder
    {
        return $query->with([
            'offer:id,title,ville,user_id,status',
            'sender:id,name,profile_photo,status,localisation',
            'receiver:id,name,profile_photo,status,localisation',
        ]);
    }
}