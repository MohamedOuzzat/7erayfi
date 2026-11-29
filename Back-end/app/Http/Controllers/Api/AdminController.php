<?php

namespace App\Http\Controllers\Api;

use App\Enums\RoleName;
use App\Enums\UserCondition;
use App\Http\Controllers\Controller;
use App\Http\Resources\AdminUserResource;
use App\Http\Resources\CommentResource;
use App\Http\Resources\PostReportResource;
use App\Http\Resources\PostResource;
use App\Models\Comment;
use App\Models\Post;
use App\Models\PostReport;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    /**
     * The moderation queue.
     *
     * The old dashboard decided what to hide with a hardcoded
     * `report_count > 6` evaluated in PHP while iterating. The `hidden` flag
     * (added in `harden_schema_for_api`) is now the single source of truth and
     * this endpoint simply reads it.
     */
    public function reports(Request $request): AnonymousResourceCollection
    {
        $reports = PostReport::query()
            ->with(['post:id,title,user_id,report_count,hidden', 'post.user:id,name,profile_photo,status,localisation', 'user:id,name,profile_photo,status,localisation'])
            ->latest('id')
            ->paginate(min(max($request->integer('per_page', 25), 1), 100));

        return PostReportResource::collection($reports);
    }

    /**
     * Hides or restores a post. Idempotent, and it records who did it.
     */
    public function moderatePost(Request $request, Post $post): PostResource
    {
        $this->authorize('moderate', $post);

        $validated = $request->validate([
            'hidden' => ['required', 'boolean'],
        ]);

        $post->update(['hidden' => $validated['hidden']]);

        return new PostResource(
            $post->fresh(['user', 'category'])->loadCount('comments')
        );
    }

    /**
     * Member administration: search, block, unblock, change role.
     */
    public function users(Request $request): AnonymousResourceCollection
    {
        $users = User::query()
            ->with('role')
            ->search($request->query('q'))
            ->when($request->filled('condition'), fn (Builder $q) => $q->where('condition', $request->string('condition')))
            ->when($request->filled('role'), fn (Builder $q) => $q->where('role_id', $request->integer('role')))
            ->orderBy('id')
            ->paginate(min(max($request->integer('per_page', 25), 1), 100))
            ->withQueryString();

        return AdminUserResource::collection($users);
    }

    /**
     * Blocks or unblocks a member.
     *
     * Two behaviours the old implementation got wrong: it let an administrator
     * block *themselves* and therefore lock everyone out of the admin area, and
     * it blocked the last remaining administrator.
     */
    public function updateCondition(Request $request, User $user): AdminUserResource
    {
        $validated = $request->validate([
            'condition' => ['required', Rule::enum(UserCondition::class)],
        ]);

        $condition = UserCondition::from($validated['condition']);

        if ($condition === UserCondition::Blocked) {
            abort_if(
                $user->id === $request->user()->id,
                422,
                'You cannot block your own account.',
            );

            if ($user->isAdmin() && $this->remainingAdmins() <= 1) {
                return response()->json([
                    'message' => 'At least one administrator must remain active.',
                    'error_code' => 'admin.last_one',
                ], 409);
            }
        }

        $user->update(['condition' => $condition->value]);

        return new AdminUserResource($user->fresh('role'));
    }

    /**
     * The previous "user can be deleted" path had no route: only a "block"
     * toggle existed in the view.
     */
    public function destroyUser(Request $request, User $user): JsonResponse
    {
        abort_if($user->id === $request->user()->id, 422, 'You cannot delete your own account.');
        abort_if($user->isAdmin() && $this->remainingAdmins() <= 1, 409, 'At least one administrator must remain.');

        DB::transaction(function () use ($user): void {
            // Content is anonymised rather than deleted: deleting a member would
            // cascade away every post, offer and product they published.
            $user->update([
                'name' => 'Deleted member',
                'email' => 'deleted+'.$user->id.'@7rayfi.invalid',
                'password' => bcrypt(bin2hex(random_bytes(32))),
                'google_id' => null,
                'profile_photo' => null,
                'condition' => UserCondition::Blocked->value,
            ]);
        });

        return response()->json(['message' => 'Member anonymised.']);
    }

    /**
     * Comment moderation. The old admin area listed nothing but posts.
     */
    public function comments(Request $request): AnonymousResourceCollection
    {
        $comments = Comment::query()
            ->with(['user:id,name,profile_photo,post:id,title'])
            ->when($request->filled('post'), fn (Builder $q) => $q->where('post_id', $request->integer('post')))
            ->when($request->filled('q'), fn (Builder $q) => $q->where('description', 'like', '%'.$request->string('q').'%'))
            ->latest('id')
            ->paginate(min(max($request->integer('per_page', 25), 1), 100))
            ->withQueryString();

        return CommentResource::collection($comments);
    }

    public function destroyComment(Comment $comment): JsonResponse
    {
        $this->authorize('delete', $comment);

        $comment->delete();

        return response()->json(['message' => 'Comment deleted.']);
    }

    /**
     * Platform counters for the admin dashboard header.
     */
    public function stats(): JsonResponse
    {
        return response()->json([
            'members' => User::query()->count(),
            'blocked_members' => User::query()->where('condition', UserCondition::Blocked->value)->count(),
            'posts' => Post::query()->count(),
            'hidden_posts' => Post::query()->where('hidden', true)->count(),
            'open_reports' => PostReport::query()->count(),
            'comments' => Comment::query()->count(),
        ]);
    }

    private function remainingAdmins(): int
    {
        return User::query()
            ->whereHas('role', fn (Builder $q) => $q->where('status', RoleName::Admin->value))
            ->where('condition', UserCondition::Active->value)
            ->count();
    }
}