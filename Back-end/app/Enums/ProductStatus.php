<?php

namespace App\Enums;

enum ProductStatus: string
{
    case Available = 'disponible';
    case Sold = 'vendu';

    public function label(): string
    {
        return match ($this) {
            self::Available => 'Available',
            self::Sold => 'Sold',
        };
    }
}