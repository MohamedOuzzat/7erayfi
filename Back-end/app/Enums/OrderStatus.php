<?php

namespace App\Enums;

/**
 * `orders.status`. The column existed but was never read or written by any
 * application code; it is now driven by the marketplace purchase flow.
 */
enum OrderStatus: string
{
    case Waiting = 'waiting';
    case Active = 'active';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Waiting => 'Pending',
            self::Active => 'Completed',
            self::Cancelled => 'Cancelled',
        };
    }
}