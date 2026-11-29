<?php

namespace App\Policies;

use App\Models\Comment;
use App\Models\User;

class CommentPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Comment $comment): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return ! $user->isBlocked();
    }

    /** Comments are immutable once posted. */
    public function update(User $user, Comment $comment): bool
    {
        return false;
    }

    /**
     * The comment's author, or the author of the post it hangs on.
     */
    public function delete(User $user, Comment $comment): bool
    {
        return $comment->user_id === $user->id
            || $comment->post?->user_id === $user->id
            || $user->isAdmin();
    }

    public function restore(User $user, Comment $comment): bool
    {
        return false;
    }

    public function forceDelete(User $user, Comment $comment): bool
    {
        return $user->isAdmin();
    }
}