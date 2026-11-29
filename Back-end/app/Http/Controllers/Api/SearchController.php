<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CoursResource;
use App\Http\Resources\OfferResource;
use App\Http\Resources\PostResource;
use App\Http\Resources\ProductResource;
use App\Http\Resources\PublicUserResource;
use App\Models\Cours;
use App\Models\Offer;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Cross-entity search.
 *
 * The monolith had a single `SearchController` that ran one `LIKE` per table and
 * concatenated the results into a flat array of five different shapes, so the
 * frontend had to guess the type of each row. Results are now grouped and typed.
 */
class SearchController extends Controller
{
    /**
     * @return array<int, string>
     */
    private const TYPES = ['posts', 'products', 'offers', 'cours', 'users'];

    public function __invoke(Request $request): JsonResponse
    {
        $term = trim((string) $request->query('q', ''));
        $limit = min(max($request->integer('limit', 10), 1), 25);

        $requested = array_values(array_intersect(
            (array) $request->query('type', self::TYPES),
            self::TYPES,
        )) ?: self::TYPES;

        if (mb_strlen($term) < 2) {
            return response()->json([
                'meta' => ['term' => $term, 'results' => []],
                'message' => 'Enter at least two characters.',
            ]);
        }

        $results = [];

        foreach ($requested as $type) {
            $results[$type] = match ($type) {
                'posts' => PostResource::collection(
                    Post::query()->search($term)
                        ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                        ->withCount('comments')
                        ->latest('id')
                        ->limit($limit)
                        ->get()
                )->resolve(),

                'products' => ProductResource::collection(
                    Product::query()->search($term)
                        ->available()
                        ->with(['seller:id,name,profile_photo,status,localisation', 'category:id,name'])
                        ->latest('id')
                        ->limit($limit)
                        ->get()
                )->resolve(),

                'offers' => OfferResource::collection(
                    Offer::query()->search($term)
                        ->open()
                        ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                        ->withCount('demandes')
                        ->latest('id')
                        ->limit($limit)
                        ->get()
                )->resolve(),

                'cours' => CoursResource::collection(
                    Cours::query()->search($term)
                        ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                        ->withCount('enrollments')
                        ->latest('id')
                        ->limit($limit)
                        ->get()
                )->resolve(),

                'users' => PublicUserResource::collection(
                    User::query()->search($term)
                        ->artisans()
                        ->orderBy('name')
                        ->limit($limit)
                        ->get()
                )->resolve(),
            };
        }

        $total = array_sum(array_map('count', $results));

        return response()->json([
            'meta' => ['term' => $term, 'total' => $total],
            'results' => $results,
        ]);
    }
}