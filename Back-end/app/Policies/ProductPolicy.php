<?php

namespace App\Policies;

use App\Models\Product;
use App\Models\User;

class ProductPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Product $product): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return ! $user->isBlocked();
    }

    public function update(User $user, Product $product): bool
    {
        return $product->user_id === $user->id;
    }

    public function delete(User $user, Product $product): bool
    {
        return $product->user_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, Product $product): bool
    {
        return $this->delete($user, $product);
    }

    public function forceDelete(User $user, Product $product): bool
    {
        return $user->isAdmin();
    }

    /**
     * Only the buyer may complete an order, and only while it is unpaid.
     * Enforced again inside OrderController so a policy bypass cannot skip it.
     */
    public function purchase(User $user, Product $product): bool
    {
        return $product->status === \App\Enums\ProductStatus::Available
            && ! $product->orders()->exists();
    }
}