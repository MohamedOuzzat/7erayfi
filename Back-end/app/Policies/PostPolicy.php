<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;

class PostPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Post $post): bool
    {
        return ! $post->hidden || $post->user_id === $user->id || $user->isAdmin();
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Post $post): bool
    {
        return $post->user_id === $user->id;
    }

    public function delete(User $user, Post $post): bool
    {
        return $post->user_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, Post $post): bool
    {
        return $post->user_id === $user->id || $user->isAdmin();
    }

    public function forceDelete(User $user, Post $post): bool
    {
        return $user->isAdmin();
    }

    /**
     * Anyone may report a post — except the author, who would only inflate
     * their own moderation queue.
     */
    public function report(User $user, Post $post): bool
    {
        return $post->user_id !== $user->id;
    }

    /**
     * Only an administrator hides or un-hides a post.
     */
    public function moderate(User $user, Post $post): bool
    {
        return $user->isAdmin();
    }
}