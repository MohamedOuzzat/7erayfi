<?php

namespace App\Models;

use App\Enums\ProductStatus;
use App\Models\Concerns\ResolvesMediaUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasOneThrough;

class Product extends Model
{
    use HasFactory, ResolvesMediaUrl;

    /**
     * `user_id`, `order_id` and `status` are server-owned. Previously `user_id`
     * was fillable *and* reassigned to the buyer on purchase, so the seller of a
     * listing could not be identified afterwards.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
        'price',
        'category_id',
        'photo',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'status' => ProductStatus::class,
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /** The seller. Never overwritten by a purchase. */
    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * The buyer, reached through the order created at purchase time.
     * Null until the listing is sold.
     */
    public function buyer(): HasOneThrough
    {
        return $this->hasOneThrough(
            User::class,
            Order::class,
            'id',       // orders.id
            'id',       // users.id
            'order_id', // products.order_id
            'user_id',  // orders.user_id
        );
    }

    /**
     * A listing is bought at most once, so this is a HasOne and not a HasMany.
     */
    public function order(): HasOne
    {
        return $this->hasOne(Order::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function isSold(): bool
    {
        return $this->status === ProductStatus::Sold;
    }

    // -----------------------------------------------------------------
    // Scopes
    // -----------------------------------------------------------------

    /** @param  Builder<Product>  $query */
    public function scopeAvailable(Builder $query): Builder
    {
        return $query->where('status', ProductStatus::Available->value);
    }

    /** @param  Builder<Product>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%';

        return $query->where(function (Builder $q) use ($like): void {
            $q->where('name', 'like', $like)->orWhere('description', 'like', $like);
        });
    }

    public function photoUrl(): ?string
    {
        return $this->resolveMediaUrl($this->photo, 'products');
    }
}