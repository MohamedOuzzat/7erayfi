<?php

namespace App\Http\Controllers\Api;

use App\Enums\OrderStatus;
use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Order;
use App\Models\Product;
use App\Services\MediaService;
use App\Services\PointsService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $products = Product::query()
            ->with(['seller:id,name,profile_photo,status,localisation', 'category:id,name'])
            ->search($request->query('q'))
            ->when($request->filled('category'), fn (Builder $q) => $q->where('category_id', $request->integer('category')))
            // `status` defaults to Available: sold and reserved listings must not
            // leak into the public catalogue.
            ->when($request->filled('status'), fn (Builder $q) => $q->whereIn('status', (array) $request->query('status')), fn (Builder $q) => $q->available())
            ->when($request->boolean('mine'), fn (Builder $q) => $q->where('user_id', $request->user()->id))
            ->orderByDesc('id')
            ->paginate(min(max($request->integer('per_page', 12), 1), 50))
            ->withQueryString();

        return ProductResource::collection($products);
    }

    public function store(StoreProductRequest $request, MediaService $media): ProductResource
    {
        $product = DB::transaction(function () use ($request, $media) {
            $data = $request->safe()->except('photo');

            if ($request->hasFile('photo')) {
                $data['photo'] = $media->store($request->file('photo'), 'products');
            }

            $product = Product::create($data + [
                'user_id' => $request->user()->id,
                'status' => ProductStatus::Available->value,
            ]);

            $request->user()->increment('solde', PointsService::PRODUCT_LISTED);

            return $product;
        });

        return new ProductResource($product->load(['seller', 'category']));
    }

    public function show(Product $product): ProductResource
    {
        return new ProductResource($product->load(['seller', 'category', 'buyer']));
    }

    public function update(UpdateProductRequest $request, Product $product, MediaService $media): ProductResource
    {
        $this->authorize('update', $product);

        // A sold listing is a financial record; its description must stay frozen.
        abort_if($product->status !== ProductStatus::Available, 409, 'A sold listing can no longer be edited.');

        $data = $request->safe()->except('photo');

        if ($request->hasFile('photo')) {
            $data['photo'] = $media->replace($request->file('photo'), 'products', $product->photo);
        }

        $product->fill($data)->save();

        return new ProductResource($product->fresh(['seller', 'category']));
    }

    public function destroy(Product $product, MediaService $media): JsonResponse
    {
        $this->authorize('delete', $product);

        DB::transaction(function () use ($product, $media) {
            $media->delete($product->photo, 'products');
            $product->delete();
        });

        return response()->json(['message' => 'Listing removed.']);
    }

    /**
     * Records the sale.
     *
     * The old implementation was `Product::findOrFail(...)->update(['user_id' =>
     * Auth::id()])`: it overwrote the seller column, never created an `orders`
     * row, never charged the buyer, and happily "sold" the same listing twice.
     * This is now a single locked transaction.
     */
    public function purchase(Request $request, Product $product, PointsService $points): JsonResponse
    {
        $buyer = $request->user();

        abort_if((int) $product->user_id === (int) $buyer->id, 422, 'You cannot buy your own listing.');
        abort_if($product->status !== ProductStatus::Available, 409, 'This listing is no longer available.');

        $order = DB::transaction(function () use ($product, $buyer, $points) {
            // Re-read under a row lock: the check above used a stale attribute.
            $locked = Product::query()->lockForUpdate()->findOrFail($product->id);

            abort_if($locked->status !== ProductStatus::Available, 409, 'This listing is no longer available.');

            $price = (float) $locked->price;

            $commission = round($price * PointsService::SALE_COMMISSION / 100, 2);
            $sellerPayout = round($price - $commission, 2);

            $order = Order::create([
                'user_id' => $buyer->getKey(),
                'date_of_order' => now(),
                'status' => OrderStatus::Active->value,
            ]);

            // `withdraw` re-checks the balance under its own lock and throws
            // instead of letting `solde` go negative.
            $points->withdraw($buyer, $price);

            $locked->seller()->lockForUpdate()->first()?->increment('solde', $sellerPayout);

            $locked->update([
                'status' => ProductStatus::Sold->value,
                'order_id' => $order->id,
            ]);

            return $order;
        });

        return response()->json([
            'message' => 'Purchase complete.',
            'order' => [
                'id' => $order->id,
                'status' => $order->status->value,
                'date_of_order' => $order->date_of_order->toDateString(),
                'total' => (float) $product->price,
            ],
        ], 201);
    }
}