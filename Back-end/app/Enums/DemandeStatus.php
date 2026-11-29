<?php

namespace App\Enums;

/**
 * Lifecycle of a job application sent through `POST /api/offers/{offer}/demandes`.
 *
 * The `demandes` table had no status column at all, while the Blade UI already
 * displayed "En attente", "En cours", "Terminees" and a "Refuser" button. This
 * enum makes that implicit state machine explicit and enforceable.
 *
 * Receiver (employer) transitions:
 *   pending     -> accepted | refused
 *   accepted    -> in_progress | refused
 *   in_progress -> completed
 *
 * Sender (applicant) transitions:
 *   pending | accepted | in_progress -> cancelled
 */
enum DemandeStatus: string
{
    case Pending = 'pending';
    case Accepted = 'accepted';
    case InProgress = 'in_progress';
    case Completed = 'completed';
    case Refused = 'refused';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Pending',
            self::Accepted => 'Accepted',
            self::InProgress => 'In progress',
            self::Completed => 'Completed',
            self::Refused => 'Refused',
            self::Cancelled => 'Cancelled',
        };
    }

    public function isTerminal(): bool
    {
        return match ($this) {
            self::Completed, self::Refused, self::Cancelled => true,
            default => false,
        };
    }

    /**
     * Transitions the *receiver* of the application (the offer owner) may drive.
     *
     * @return array<int, self>
     */
    public function transitionsForReceiver(): array
    {
        return match ($this) {
            self::Pending => [self::Accepted, self::Refused],
            self::Accepted => [self::InProgress, self::Refused],
            self::InProgress => [self::Completed],
            default => [],
        };
    }

    /**
     * Transitions the *sender* (the applicant) may drive.
     *
     * @return array<int, self>
     */
    public function transitionsForSender(): array
    {
        return match ($this) {
            self::Pending, self::Accepted, self::InProgress => [self::Cancelled],
            default => [],
        };
    }

    /**
     * Whether the given status is reachable from the current one by a receiver.
     */
    public function receiverCanTransitionTo(self $target): bool
    {
        return in_array($target, $this->transitionsForReceiver(), true);
    }

    /**
     * Whether the given status is reachable from the current one by a sender.
     */
    public function senderCanTransitionTo(self $target): bool
    {
        return in_array($target, $this->transitionsForSender(), true);
    }

    /**
     * Parses the raw query values `?status[]=...` into enum cases, dropping
     * anything unrecognised instead of letting it reach the database.
     *
     * @param  array<int, mixed>  $values
     * @return array<int, self>
     */
    public static function parseMany(array $values): array
    {
        return array_values(array_filter(array_map(
            static fn (mixed $value) => is_string($value) ? self::tryFrom($value) : null,
            $values,
        )));
    }
}