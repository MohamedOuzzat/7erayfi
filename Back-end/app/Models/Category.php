<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
    ];

    public function posts(): HasMany
    {
        return $this->hasMany(Post::class);
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function cours(): HasMany
    {
        return $this->hasMany(Cours::class);
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    /**
     * Seed data stores names such as "🏺 Céramique & Poterie". Splitting the
     * leading emoji keeps the frontend able to render a clean icon + label.
     *
     * @return array{emoji: ?string, label: string}
     */
    public function splitName(): array
    {
        $name = (string) $this->name;

        if (preg_match('/^(\p{So}|\p{Sk})[\s\x{00A0}]*(.+)$/u', $name, $matches) === 1) {
            return ['emoji' => $matches[1], 'label' => trim($matches[2])];
        }

        return ['emoji' => null, 'label' => trim($name)];
    }

    public function slug(): string
    {
        $label = Str::slug($this->splitName()['label']);

        return $label !== '' ? $label : 'categorie-'.$this->getKey();
    }

    /** @param  Builder<Category>  $query */
    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);

        if ($term === '') {
            return $query;
        }

        return $query->where('name', 'like', '%'.str_replace(['%', '_'], ['\%', '\_'], $term).'%');
    }

    /** @param  Builder<Category>  $query */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('name');
    }
}