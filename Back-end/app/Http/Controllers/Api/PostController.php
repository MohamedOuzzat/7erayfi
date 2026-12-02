<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReportPostRequest;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\CommentResource;
use App\Http\Resources\PostResource;
use App\Http\Resources\PublicUserResource;
use App\Models\Category;
use App\Models\Comment;
use App\Models\Post;
use App\Models\PostReport;
use App\Services\MediaService;
use App\Services\PointsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class PostController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $posts = Post::query()
            ->feed()
            ->search($request->query('q'))
            ->when($request->filled('category'), fn ($q) => $q->where('category_id', $request->integer('category')))
            ->when($request->filled('category'), fn ($q) => $q->with('category:id,name'))
            ->when($request->boolean('mine'), fn ($q) => $q->where('user_id', $request->user()->id))
            ->latest('id')
            ->paginate($this->perPage($request))
            ->withQueryString();

        return PostResource::collection($posts);
    }

    public function store(StorePostRequest $request, MediaService $media): PostResource
    {
        $post = DB::transaction(function () use ($request, $media) {
            $data = $request->safe()->except('photo');

            if ($request->hasFile('photo')) {
                $data['photo_URL'] = $media->store($request->file('photo'), 'posts');
            }

            $post = Post::create($data + ['user_id' => $request->user()->id]);

            $request->user()->increment('solde', PointsService::POST_CREATED);

            return $post;
        });

        return new PostResource($post->load(['user', 'category']));
    }

    public function show(Post $post): PostResource
    {
        abort_if($post->hidden && ! request()->user()?->isAdmin(), 404);

        return new PostResource(
            $post->load(['user', 'category'])->loadCount('comments')
        );
    }

    public function update(UpdatePostRequest $request, Post $post, MediaService $media): PostResource
    {
        $this->authorize('update', $post);

        $data = $request->safe()->except('photo');

        if ($request->hasFile('photo')) {
            $data['photo_URL'] = $media->replace($request->file('photo'), 'posts', $post->photo_URL);
        }

        $post->fill($data)->save();

        return new PostResource($post->fresh(['user', 'category'])->loadCount('comments'));
    }

    public function destroy(Post $post, MediaService $media): JsonResponse
    {
        $this->authorize('delete', $post);

        $media->delete($post->photo_URL, 'posts');
        $post->delete();

        return response()->json(['message' => 'Post deleted.']);
    }

    /**
     * `PUT /dashboard/{id}/report` incremented a counter with no dedupe, so one
     * member could push a post over the admin threshold on their own. Reporting
     * is now `POST`, deduplicated per (post, reporter), and rate limited.
     */
    public function report(ReportPostRequest $request, Post $post): JsonResponse
    {
        abort_if($post->hidden, 409, 'This post is already hidden.');

        $alreadyReported = PostReport::query()
            ->where('post_id', $post->id)
            ->where('user_id', $request->user()->id)
            ->exists();

        if ($alreadyReported) {
            return response()->json([
                'message' => 'You have already reported this post.',
                'error_code' => 'report.duplicate',
            ], 409);
        }

        DB::transaction(function () use ($request, $post): void {
            PostReport::create([
                'post_id' => $post->id,
                'user_id' => $request->user()->id,
                'reason' => $request->validated('reason'),
            ]);

            $post->increment('report_count');
        });

        return response()->json([
            'message' => 'Report received. A moderator will review it.',
            'report_count' => $post->fresh()->report_count,
        ], 201);
    }

    // -----------------------------------------------------------------
    // Comments (nested under a post)
    // -----------------------------------------------------------------

    public function comments(Post $post): AnonymousResourceCollection
    {
        return CommentResource::collection(
            $post->comments()
                ->with('user:id,name,profile_photo,status,localisation')
                ->oldest()
                ->paginate($this->perPage(request()))
        );
    }

    public function storeComment(StoreCommentRequest $request, Post $post): CommentResource
    {
        // Both rewards and the insert share one transaction: previously the
        // Comment row was committed *before* `Post::findOrFail` could throw,
        // leaving an orphan comment with no reward and a dangling post id.
        $comment = DB::transaction(function () use ($request, $post) {
            $comment = $post->comments()->create([
                'description' => $request->validated('description'),
                'user_id' => $request->user()->id,
            ]);

            $post->user()->increment('solde', PointsService::COMMENT_RECEIVED);
            $request->user()->increment('solde', PointsService::COMMENT_GIVEN);

            return $comment;
        });

        return new CommentResource($comment->load('user:id,name,profile_photo,status,localisation'));
    }

    public function destroyComment(Post $post, Comment $comment): JsonResponse
    {
        abort_if($comment->post_id !== $post->id, 404);

        $this->authorize('delete', $comment);

        $comment->delete();

        return response()->json(['message' => 'Comment deleted.']);
    }

    // -----------------------------------------------------------------
    // Dashboard side widgets, now real endpoints rather than
    // three heterogeneous collections crammed into one view payload.
    // -----------------------------------------------------------------

    public function categories(): AnonymousResourceCollection
    {
        return CategoryResource::collection(Category::query()->ordered()->get());
    }

    /**
     * Replaces the "first letter of my name" LIKE query that lived inside the
     * feed controller and returned up to 5 arbitrary members.
     */
    public function suggestions(Request $request): AnonymousResourceCollection
    {
        $users = User::query()
            ->suggestedFor($request->user())
            ->get();

        return PublicUserResource::collection($users);
    }

    private function perPage(Request $request): int
    {
        return min(max($request->integer('per_page', 12), 1), 50);
    }
}