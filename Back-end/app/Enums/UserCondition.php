<?php

namespace App\Enums;

/**
 * Moderation state of an account. `Blocked` users keep read access to their own
 * profile and session, but every write and every content endpoint is refused
 * with a 403 carrying the `account.blocked` error code so the frontend can route
 * them to the dedicated screen.
 */
enum UserCondition: string
{
    case Blocked = 'blocke';
    case Active = 'deblocke';

    public function label(): string
    {
        return match ($this) {
            self::Blocked => 'Blocked',
            self::Active => 'Active',
        };
    }
}