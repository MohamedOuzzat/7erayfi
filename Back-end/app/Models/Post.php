<?php

namespace App\Models;

use App\Models\Concerns\ResolvesMediaUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Post extends Model
{
    use HasFactory, ResolvesMediaUrl;

    /**
     * `user_id`, `report_count` and `hidden` are privileged columns and are
     * excluded so a request body can never set them.
     *
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'description',
        'photo_URL',
        'video_URL',
        'category_id',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'report_count' => 'integer',
            'hidden' => 'boolean',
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

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    public function reports(): HasMany
    {
        return $this->hasMany(PostReport::class);
    }

    // -----------------------------------------------------------------
    // Scopes
    // -----------------------------------------------------------------

    /** @param  Builder<Post>  $query */
    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('hidden', false);
    }

    /** @param  Builder<Post>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%';

        return $query->where(function (Builder $q) use ($like): void {
            $q->where('title', 'like', $like)->orWhere('description', 'like', $like);
        });
    }

    /** @param  Builder<Post>  $query */
    public function scopeFeed(Builder $query): Builder
    {
        return $query->visible()
            ->with(['user:id,name,profile_photo,status', 'category:id,name'])
            ->withCount('comments');
    }

    /** @param  Builder<Post>  $query */
    public function scopeReported(Builder $query, int $threshold = 6): Builder
    {
        return $query->where('report_count', '>', $threshold)->latest();
    }

    // -----------------------------------------------------------------
    // Presentation
    // -----------------------------------------------------------------

    public function photoUrl(): ?string
    {
        return $this->resolveMediaUrl($this->photo_URL, 'posts');
    }

    public function videoUrl(): ?string
    {
        $value = $this->video_URL;

        if ($value === null || $value === '') {
            return null;
        }

        // Historically a bare filename was stored here; today it is always a URL.
        return preg_match('#^https?://#i', $value) === 1 ? $value : null;
    }
}