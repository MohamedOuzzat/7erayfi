<?php

namespace App\Exceptions;

use App\Models\User;
use RuntimeException;

class InsufficientPointsException extends RuntimeException
{
    public function __construct(User $user, float $amount)
    {
        parent::__construct(sprintf(
            'Member #%d needs %.2f points but only has %.2f.',
            $user->getKey(),
            $amount,
            (float) $user->solde,
        ));
    }

    /**
     * Lets the API answer with a stable, machine-readable code so the frontend
     * can show the "top up your balance" screen instead of a generic error.
     */
    public function render(): array
    {
        return response()->json([
            'message' => 'You do not have enough points for this action.',
            'error_code' => 'insufficient_points',
        ], 422);
    }
}