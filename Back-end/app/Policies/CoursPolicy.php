<?php

namespace App\Policies;

use App\Models\Cours;
use App\Models\User;

class CoursPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Cours $cours): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return ! $user->isBlocked();
    }

    public function update(User $user, Cours $cours): bool
    {
        return $cours->user_id === $user->id;
    }

    public function delete(User $user, Cours $cours): bool
    {
        return $cours->user_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, Cours $cours): bool
    {
        return $this->delete($user, $cours);
    }

    public function forceDelete(User $user, Cours $cours): bool
    {
        return $user->isAdmin();
    }
}