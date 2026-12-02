<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOfferRequest;
use App\Http\Requests\UpdateOfferRequest;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\OfferResource;
use App\Models\Category;
use App\Models\Offer;
use App\Services\MediaService;
use App\Services\PointsService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class OfferController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $offers = Offer::query()
            ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
            ->withCount('demandes')
            ->search($request->query('q'))
            ->when($request->filled('category'), fn (Builder $q) => $q->where('category_id', $request->integer('category')))
            ->when($request->filled('ville'), fn (Builder $q) => $q->where('ville', $request->string('ville')))
            ->when($request->filled('min_salary'), fn (Builder $q) => $q->where('salaire', '>=', $request->query('min_salary')))
            ->when($request->has('open'), fn (Builder $q) => $request->boolean('open') ? $q->open() : $q->expired())
            ->when($request->boolean('mine'), fn (Builder $q) => $q->where('user_id', $request->user()->id))
            ->latest('id')
            ->paginate($this->perPage($request))
            ->withQueryString();

        return OfferResource::collection($offers);
    }

    public function store(StoreOfferRequest $request, MediaService $media): OfferResource
    {
        $offer = DB::transaction(function () use ($request, $media) {
            $data = $request->safe()->except('photo');

            if ($request->hasFile('photo')) {
                $data['photo'] = $media->store($request->file('photo'), 'offers');
            }

            $offer = Offer::create($data + [
                'user_id' => $request->user()->id,
                // Server-owned: never taken from the request body.
                'status' => \App\Enums\OfferStatus::Available->value,
            ]);

            $request->user()->increment('solde', PointsService::OFFER_CREATED);

            return $offer;
        });

        return new OfferResource($offer->load(['user', 'category']));
    }

    public function show(Offer $offer): OfferResource
    {
        return new OfferResource(
            $offer->load(['user', 'category'])->loadCount('demandes')
        );
    }

    public function update(UpdateOfferRequest $request, Offer $offer, MediaService $media): OfferResource
    {
        $this->authorize('update', $offer);

        $data = $request->safe()->except('photo');

        if ($request->hasFile('photo')) {
            $data['photo'] = $media->replace($request->file('photo'), 'offers', $offer->photo);
        }

        $offer->fill($data)->save();

        return new OfferResource($offer->fresh(['user', 'category'])->loadCount('demandes'));
    }

    public function destroy(Offer $offer, MediaService $media): JsonResponse
    {
        $this->authorize('delete', $offer);

        DB::transaction(function () use ($offer, $media) {
            $media->delete($offer->photo, 'offers');
            $offer->demandes()->delete();
            $offer->delete();
        });

        return response()->json(['message' => 'Offer removed.']);
    }

    /**
     * The filter rail needs the full taxonomy plus the cities and salary bounds
     * that actually exist, rather than a hardcoded list in the frontend.
     */
    public function facets(): JsonResponse
    {
        $bounds = Offer::query()
            ->selectRaw('MIN(salaire) as min_salary, MAX(salaire) as max_salary')
            ->first();

        return response()->json([
            'categories' => CategoryResource::collection(Category::query()->ordered()->get())->resolve(),
            'villes' => Offer::query()
                ->whereNotNull('ville')
                ->distinct()
                ->orderBy('ville')
                ->pluck('ville')
                ->values(),
            'salary_range' => [
                'min' => (float) ($bounds->min_salary ?? 0),
                'max' => (float) ($bounds->max_salary ?? 0),
            ],
        ]);
    }

    private function perPage(Request $request): int
    {
        return min(max($request->integer('per_page', 12), 1), 50);
    }
}