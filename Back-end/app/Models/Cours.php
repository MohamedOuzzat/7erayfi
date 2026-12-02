<?php

namespace App\Models;

use App\Models\Concerns\ResolvesMediaUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Cours extends Model
{
    use HasFactory, ResolvesMediaUrl;

    protected $table = 'cours';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'article',
        'url',
        'category_id',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Members subscribed to this course.
     */
    public function enrollments(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'cours_enrollments')
            ->withTimestamps();
    }

    /** @param  Builder<Cours>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%';

        return $query->where(function (Builder $q) use ($like): void {
            $q->where('title', 'like', $like)->orWhere('article', 'like', $like);
        });
    }

    /** @param  Builder<Cours>  $query */
    public function scopeEnrolledBy(Builder $query, User $user): Builder
    {
        return $query->whereHas('enrollments', fn (Builder $q) => $q->whereKey($user->getKey()));
    }

    /**
     * The column is called `url` but has always held an uploaded image
     * filename. The API exposes it as `photo_url`.
     */
    public function photoUrl(): ?string
    {
        return $this->resolveMediaUrl($this->url, 'courses');
    }
}