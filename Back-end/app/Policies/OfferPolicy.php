<?php

namespace App\Policies;

use App\Models\Offer;
use App\Models\User;

class OfferPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Offer $offer): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return ! $user->isBlocked();
    }

    public function update(User $user, Offer $offer): bool
    {
        return $offer->user_id === $user->id;
    }

    public function delete(User $user, Offer $offer): bool
    {
        return $offer->user_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, Offer $offer): bool
    {
        return $this->delete($user, $offer);
    }

    public function forceDelete(User $user, Offer $offer): bool
    {
        return $user->isAdmin();
    }
}