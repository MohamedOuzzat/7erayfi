<?php

namespace App\Models;

use App\Enums\OfferStatus;
use App\Models\Concerns\ResolvesMediaUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Offer extends Model
{
    use HasFactory, ResolvesMediaUrl;

    /**
     * `user_id` and `status` are server-owned.
     *
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'description',
        'ville',
        'salaire',
        'photo',
        'category_id',
        'start_date',
        'end_date',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'salaire' => 'decimal:2',
            'status' => OfferStatus::class,
        ];
    }

    // -----------------------------------------------------------------
    // Relationships
    // -----------------------------------------------------------------

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function demandes(): HasMany
    {
        return $this->hasMany(Demande::class);
    }

    // -----------------------------------------------------------------
    // Scopes
    // -----------------------------------------------------------------

    /**
     * The old `index()` looped over every offer and issued an UPDATE for each
     * expired one on every page load. Expiry is now computed at read time and a
     * scheduled command (`offers:expire`) persists it once.
     *
     * @param  Builder<Offer>  $query
     */
    public function scopeOpen(Builder $query): Builder
    {
        return $query->where('status', OfferStatus::Available->value)
            ->whereDate('end_date', '>=', now());
    }

    /** @param  Builder<Offer>  $query */
    public function scopeExpired(Builder $query): Builder
    {
        return $query->whereDate('end_date', '<', now());
    }

    /** @param  Builder<Offer>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%';

        return $query->where(function (Builder $q) use ($like): void {
            $q->where('title', 'like', $like)
                ->orWhere('description', 'like', $like)
                ->orWhere('ville', 'like', $like);
        });
    }

    // -----------------------------------------------------------------
    // Presentation
    // -----------------------------------------------------------------

    public function photoUrl(): ?string
    {
        return $this->resolveMediaUrl($this->photo, 'offers');
    }

    /**
     * True once `end_date` has passed, regardless of the persisted status. The
     * frontend uses this to grey out a card without waiting for the nightly job.
     */
    public function isExpired(): bool
    {
        return $this->end_date !== null && $this->end_date->lt(today());
    }
}