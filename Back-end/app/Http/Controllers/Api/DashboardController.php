<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\CoursResource;
use App\Http\Resources\OfferResource;
use App\Http\Resources\PostResource;
use App\Http\Resources\ProductResource;
use App\Http\Resources\PublicUserResource;
use App\Models\Category;
use App\Models\Cours;
use App\Models\Offer;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The dashboard used to receive a hand-built array containing three unrelated
 * collections (posts, products, offers) plus counts, all of which the
 * frontend then had to slice apart. Each widget is now its own endpoint, so
 * each can be cached and paginated independently.
 */
class DashboardController extends Controller
{
    /**
     * Everything the "My space" landing page needs for its sidebar counters.
     */
    public function summary(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'counts' => [
                'posts' => $user->posts()->count(),
                'products' => $user->products()->count(),
                'offers' => $user->offers()->count(),
                'cours' => $user->cours()->count(),
                'demandes_sent' => $user->sentDemandes()->count(),
                'demandes_received' => $user->receivedDemandes()->count(),
            ],
            'solde' => (float) $user->solde,
        ]);
    }

    /**
     * The three cards on the dashboard, in one request.
     */
    public function widgets(Request $request): JsonResponse
    {
        $user = $request->user();
        $limit = min(max($request->integer('limit', 6), 1), 20);

        return response()->json([
            'posts' => PostResource::collection(
                Post::query()
                    ->where('user_id', $user->id)
                    ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                    ->withCount('comments')
                    ->latest('id')
                    ->limit($limit)
                    ->get()
            )->resolve(),

            'products' => ProductResource::collection(
                Product::query()
                    ->where('user_id', $user->id)
                    ->with(['seller:id,name,profile_photo,status,localisation', 'category:id,name'])
                    ->latest('id')
                    ->limit($limit)
                    ->get()
            )->resolve(),

            'offers' => OfferResource::collection(
                Offer::query()
                    ->where('user_id', $user->id)
                    ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                    ->withCount('demandes')
                    ->latest('id')
                    ->limit($limit)
                    ->get()
            )->resolve(),

            'cours' => CoursResource::collection(
                Cours::query()
                    ->enrolledBy($user)
                    ->with(['user:id,name,profile_photo,status,localisation', 'category:id,name'])
                    ->withCount('enrollments')
                    ->limit($limit)
                    ->get()
            )->resolve(),

            'categories' => CategoryResource::collection(Category::query()->ordered()->get())->resolve(),

            'suggestions' => PublicUserResource::collection(
                User::query()->suggestedFor($user)->get()
            )->resolve(),
        ]);
    }
}