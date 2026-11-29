<?php

namespace App\Policies;

use App\Models\Demande;
use App\Models\User;

class DemandePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Both parties — and, for transparency, administrators.
     */
    public function view(User $user, Demande $demande): bool
    {
        return $demande->sender_id === $user->id
            || $demande->receiver_id === $user->id
            || $user->isAdmin();
    }

    public function create(User $user): bool
    {
        return ! $user->isBlocked();
    }

    /**
     * Only the employer (receiver) may move an application through its
     * lifecycle. The applicant withdraws via `delete`.
     */
    public function update(User $user, Demande $demande): bool
    {
        return $demande->receiver_id === $user->id;
    }

    public function delete(User $user, Demande $demande): bool
    {
        return $demande->sender_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, Demande $demande): bool
    {
        return $this->delete($user, $demande);
    }

    public function forceDelete(User $user, Demande $demande): bool
    {
        return $user->isAdmin();
    }
}