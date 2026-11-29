<?php

namespace App\Enums;

/**
 * `roles.status`. Permissions are resolved through `User::isAdmin()`, which
 * reads the related role rather than the previously hardcoded `role_id === 1`
 * literal, so the ids can differ from the seeded order.
 */
enum RoleName: string
{
    case Admin = 'admin';
    case User = 'user';

    public function label(): string
    {
        return match ($this) {
            self::Admin => 'Administrator',
            self::User => 'Member',
        };
    }
}