<?php

namespace App\Enums;

/**
 * The profession a member declares: a maker (artisan) or a buyer/applicant (client).
 *
 * Note: `users.role_id` remains the authority for permissions. This enum only
 * describes what the member does, and is editable by the member themselves.
 */
enum UserStatus: string
{
    case Artisan = 'artisan';
    case Client = 'client';

    public function label(): string
    {
        return match ($this) {
            self::Artisan => 'Artisan',
            self::Client => 'Client',
        };
    }

    /** @return array<string, string> */
    public static function options(): array
    {
        return array_combine(
            array_map(fn (self $c) => $c->value, self::cases()),
            array_map(fn (self $c) => $c->label(), self::cases()),
        );
    }
}