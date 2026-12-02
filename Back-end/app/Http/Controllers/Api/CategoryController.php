<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{
    /**
     * Public: the feed filter rail needs the taxonomy before sign-in.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        return CategoryResource::collection(
            Category::query()->search($request->query('q'))->ordered()->get()
        );
    }

    /**
     * Same list, with the number of items in each. Used by the admin screen
     * rather than the public filter, so the counts are only paid for there.
     */
    public function indexWithCounts(): AnonymousResourceCollection
    {
        return CategoryResource::collection(
            Category::query()
                ->withCount(['posts', 'products', 'offers', 'cours'])
                ->ordered()
                ->get()
        );
    }

    public function store(StoreCategoryRequest $request): CategoryResource
    {
        return new CategoryResource(
            Category::create($request->validated())
        );
    }

    public function update(Request $request, Category $category): CategoryResource
    {
        $this->authorize('update', $category);

        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                // The column is nullable in the legacy schema so that half-written
                // seed rows would not break the page; the API keeps it mandatory.
                Rule::unique(Category::class, 'name')->ignore($category->id),
            ],
        ]);

        $category->update($validated);

        return new CategoryResource($category->fresh());
    }

    public function destroy(Category $category): JsonResponse
    {
        $this->authorize('delete', $category);

        // Refuse while anything still points at it rather than silently
        // orphaning posts, offers, products and courses.
        $attached = $category->posts()->count()
            + $category->offers()->count()
            + $category->products()->count()
            + $category->cours()->count();

        if ($attached > 0) {
            return response()->json([
                'message' => 'This category is still used by existing content.',
                'error_code' => 'category.in_use',
                'attached_items' => $attached,
            ], 409);
        }

        $category->delete();

        return response()->json(['message' => 'Category deleted.']);
    }
}