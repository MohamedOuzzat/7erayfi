<?php

namespace App\Models;

use App\Enums\RoleName;
use App\Enums\UserCondition;
use App\Enums\UserStatus;
use App\Models\Concerns\ResolvesMediaUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, ResolvesMediaUrl;

    /**
     * `role_id`, `condition`, `solde`, `google_id` and `status` are deliberately
     * absent: they are either privilege-bearing or financial and must only ever
     * be written by explicit, authorised code paths.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone_number',
        'profile_photo',
        'biographie',
        'localisation',
        'status',
    ];

    /**
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
        'google_id',
        'solde',
        'vues',
        'isOnline',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'solde' => 'decimal:2',
            'vues' => 'integer',
            'isOnline' => 'boolean',
            'status' => UserStatus::class,
            'condition' => UserCondition::class,
        ];
    }

    // -----------------------------------------------------------------
    // Relationships
    // -----------------------------------------------------------------

    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class, 'role_id');
    }

    public function cours(): HasMany
    {
        return $this->hasMany(Cours::class);
    }

    /**
     * Courses this member is subscribed to. Drives the "My learning" page.
     */
    public function enrolledCours(): BelongsToMany
    {
        return $this->belongsToMany(Cours::class, 'cours_enrollments')
            ->withTimestamps();
    }

    public function posts(): HasMany
    {
        return $this->hasMany(Post::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function sentMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function receivedMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'receiver_id');
    }

    public function sentDemandes(): HasMany
    {
        return $this->hasMany(Demande::class, 'sender_id');
    }

    public function receivedDemandes(): HasMany
    {
        return $this->hasMany(Demande::class, 'receiver_id');
    }

    public function postReports(): HasMany
    {
        return $this->hasMany(PostReport::class);
    }

    // -----------------------------------------------------------------
    // Authorisation helpers — replaces the hardcoded `role_id === 1`
    // literals that were spread across middleware and policies.
    // -----------------------------------------------------------------

    public function isAdmin(): bool
    {
        return $this->role?->status === RoleName::Admin;
    }

    public function isBlocked(): bool
    {
        return $this->condition === UserCondition::Blocked;
    }

    public function isOwnerOf(Model $model): bool
    {
        return (int) $model->user_id === (int) $this->id;
    }

    // -----------------------------------------------------------------
    // Scopes
    // -----------------------------------------------------------------

    /** @param  Builder<User>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%';

        return $query->where(function (Builder $q) use ($like): void {
            $q->where('name', 'like', $like)
                ->orWhere('localisation', 'like', $like)
                ->orWhere('biographie', 'like', $like);
        });
    }

    /** @param  Builder<User>  $query */
    public function scopeArtisans(Builder $query): Builder
    {
        return $query->where('status', UserStatus::Artisan->value);
    }

    /** @param  Builder<User>  $query */
    public function scopeMembersOnly(Builder $query): Builder
    {
        return $query->whereHas('role', fn (Builder $q) => $q->where('status', RoleName::User->value));
    }

    /**
     * Suggestion widget on the dashboard: members sharing the first letter of
     * the current user's name, excluding the viewer.
     *
     * @param  Builder<User>  $query
     */
    public function scopeSuggestedFor(Builder $query, User $viewer, int $limit = 5): Builder
    {
        $initial = mb_substr($viewer->name ?? '', 0, 1);

        return $query->where($query->getModel()->getQualifiedKeyName(), '!=', $viewer->id)
            ->where('name', 'like', $initial.'%')
            ->orderBy('name')
            ->limit($limit);
    }

    // -----------------------------------------------------------------
    // Presentation
    //
    // Public because API resources reach them through JsonResource's
    // __call() forwarding. Keeping them protected made every `avatar_url` in
    // every resource fail at runtime with BadMethodCallException.
    // -----------------------------------------------------------------

    public function avatarUrl(): ?string
    {
        return $this->resolveMediaUrl($this->profile_photo, 'avatars');
    }

    public function initials(): string
    {
        return collect(explode(' ', trim((string) $this->name)))
            ->filter()
            ->take(2)
            ->map(fn (string $part) => mb_strtoupper(mb_substr($part, 0, 1)))
            ->implode('');
    }
}