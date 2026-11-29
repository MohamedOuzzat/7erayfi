<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Role extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'status',
    ];

    protected function casts(): array
    {
        return [
            'status' => \App\Enums\RoleName::class,
        ];
    }

    public function users()
    {
        return $this->hasMany(User::class, 'role_id');
    }
}