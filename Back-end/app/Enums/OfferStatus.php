<?php

namespace App\Enums;

enum OfferStatus: string
{
    case Available = 'disponible';
    case Unavailable = 'indisponible';

    public function label(): string
    {
        return match ($this) {
            self::Available => 'Available',
            self::Unavailable => 'No longer available',
        };
    }
}