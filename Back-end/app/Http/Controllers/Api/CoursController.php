<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCoursRequest;
use App\Http\Requests\UpdateCoursRequest;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\CoursDetailResource;
use App\Http\Resources\CoursResource;
use App\Models\Category;
use App\Models\Cours;
use App\Services\MediaService;
use App\Services\PointsService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class CoursController extends Controller
{
    /**
     * Free course catalogue.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $cours = Cours::query()
            ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
            ->withCount('enrollments')
            ->search($request->query('q'))
            ->when($request->filled('category'), fn (Builder $q) => $q->where('category_id', $request->integer('category')))
            ->when($request->boolean('mine'), fn (Builder $q) => $q->where('user_id', $request->user()->id))
            ->orderByDesc('id')
            ->paginate(min(max($request->integer('per_page', 12), 1), 50))
            ->withQueryString();

        return CoursResource::collection($cours);
    }

    /**
     * "My learning": the courses the signed-in member is subscribed to.
     */
    public function enrolled(Request $request): AnonymousResourceCollection
    {
        $cours = Cours::query()
            ->enrolledBy($request->user())
            ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
            ->latest('cours_enrollments.enrolled_at')
            ->paginate(min(max($request->integer('per_page', 12), 1), 50));

        return CoursResource::collection($cours);
    }

    public function store(StoreCoursRequest $request, MediaService $media): CoursResource
    {
        $cours = DB::transaction(function () use ($request, $media) {
            $data = $request->safe()->except('image');

            if ($request->hasFile('image')) {
                $data['url'] = $media->store($request->file('image'), 'courses');
            }

            $cours = Cours::create($data + ['user_id' => $request->user()->id]);

            $request->user()->increment('solde', PointsService::COURS_CREATED);

            return $cours;
        });

        return new CoursResource($cours->load(['user', 'category']));
    }

    public function show(Cours $cours): CoursDetailResource
    {
        return new CoursDetailResource(
            $cours->load(['user', 'category'])->loadCount('enrollments')
        );
    }

    public function update(UpdateCoursRequest $request, Cours $cours, MediaService $media): CoursResource
    {
        $this->authorize('update', $cours);

        $data = $request->safe()->except('image');

        if ($request->hasFile('image')) {
            $data['url'] = $media->replace($request->file('image'), 'courses', $cours->url);
        }

        $cours->fill($data)->save();

        return new CoursResource($cours->fresh(['user', 'category']));
    }

    public function destroy(Cours $cours, MediaService $media): JsonResponse
    {
        $this->authorize('delete', $cours);

        DB::transaction(function () use ($cours, $media) {
            $media->delete($cours->url, 'courses');
            $cours->delete();
        });

        return response()->json(['message' => 'Course removed.']);
    }

    /**
     * Enrolment.
     *
     * Previously this existed only as a button in a Blade template: nothing was
     * written, so a member's learning history was unrecoverable. It is now
     * idempotent (the pivot has a unique key) and pays the author a one-off
     * reward the first time only.
     */
    public function enrol(Request $request, Cours $cours, PointsService $points): JsonResponse
    {
        $member = $request->user();

        abort_if($cours->user_id === $member->id, 422, 'You are already the author of this course.');

        $created = DB::transaction(function () use ($cours, $member, $points): bool {
            if ($cours->enrollments()->whereKey($member->getKey())->exists()) {
                return false;
            }

            $cours->enrollments()->attach($member->getKey());

            // Author reward, paid under a row lock so two simultaneous
            // enrolments cannot both credit it for the same subscriber.
            $cours->user()->lockForUpdate()->first()?->increment('solde', PointsService::COURS_ENROLLED);

            return true;
        });

        return response()->json([
            'message' => $created ? 'Enrolled.' : 'Already enrolled.',
            'enrolled' => true,
        ], $created ? 201 : 200);
    }

    public function unenrol(Request $request, Cours $cours): JsonResponse
    {
        $cours->enrollments()->detach($request->user()->getKey());

        return response()->json(['message' => 'Unsubscribed.', 'enrolled' => false]);
    }

    /**
     * The taxonomy. There is a single `categories` table shared by posts,
     * products, offers and courses, so this is the same list the feed filter
     * uses rather than a separate course taxonomy.
     */
    public function categories(): AnonymousResourceCollection
    {
        return CategoryResource::collection(Category::query()->ordered()->get());
    }
}