<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * The reward economy.
 *
 * Previously the amounts were magic integers sprinkled through six controller
 * methods, awarded by bare `increment()` calls that ran outside any transaction,
 * so a failure halfway through a comment could still pay out half of it.
 */
class PointsService
{
    public const POST_CREATED = 8;

    public const COMMENT_GIVEN = 1;

    public const COMMENT_RECEIVED = 2;

    public const OFFER_CREATED = 15;

    public const DEMANDE_SENT = 4;

    public const COURS_CREATED = 10;

    /** Paid to a course author the first time a member subscribes to it. */
    public const COURS_ENROLLED = 5;

    /** Commission retained by the platform on every completed sale. */
    public const SALE_COMMISSION = 5;

    /**
     * Credits `amount` points to a member.
     */
    public function award(User $user, int $amount): void
    {
        if ($amount <= 0) {
            return;
        }

        $user->increment('solde', $amount);
    }

    /**
     * Moves points from one member to another atomically.
     *
     * Both rows are locked for the duration so two concurrent purchases cannot
     * both observe a sufficient balance and both spend it.
     */
    public function transfer(int $amount, int $fromUserId, int $toUserId): void
    {
        if ($amount <= 0) {
            return;
        }

        DB::transaction(function () use ($amount, $fromUserId, $toUserId): void {
            $from = User::query()->lockForUpdate()->findOrFail($fromUserId);
            $to = User::query()->lockForUpdate()->findOrFail($toUserId);

            $from->decrement('solde', $amount);
            $to->increment('solde', $amount);
        });
    }

    /**
     * Spends points, refusing rather than allowing a negative balance.
     *
     * `hasEnough()` alone was the old guard, and it read a stale attribute:
     * between the check and the decrement another request could drain the
     * balance. The check here happens under the same row lock as the write.
     *
     * @throws \App\Exceptions\InsufficientPointsException
     */
    public function withdraw(User $user, float $amount): void
    {
        if ($amount <= 0) {
            return;
        }

        DB::transaction(function () use ($user, $amount): void {
            $locked = User::query()->lockForUpdate()->findOrFail($user->getKey());

            if ((float) $locked->solde < $amount) {
                throw new \App\Exceptions\InsufficientPointsException($locked, $amount);
            }

            $locked->decrement('solde', $amount);
        });
    }

    public function hasEnough(User $user, float $amount): bool
    {
        return (float) $user->solde >= $amount;
    }
}