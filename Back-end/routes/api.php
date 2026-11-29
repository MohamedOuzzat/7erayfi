<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\CoursController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\DemandeController;
use App\Http\Controllers\Api\GoogleAuthController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\OfferController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\SearchController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API routes
|--------------------------------------------------------------------------
|
| This is the only route file registered (see bootstrap/app.php). The frontend
| is a separate Next.js application, so there is no `web` route file and no
| Blade view is ever rendered.
|
| Two middleware stacks are used deliberately:
|
|   auth:sanctum        the request carries a bearer token issued by this API.
|                       The browser never holds it: the Next.js BFF attaches
|                       the token from an httpOnly cookie on the server side.
|   auth:sanctum,active the member is additionally not suspended.
|
| `active` is deliberately absent from a few read-only routes so a suspended
| member keeps working access to their own data and can see why they were
| suspended.
|
*/

// ======================================================================
// Public
// ======================================================================

Route::get('/health', fn () => response()->json([
    'status' => 'ok',
    'service' => config('app.name'),
    'time' => now()->toIso8601String(),
]));

Route::post('/auth/register', [AuthController::class, 'register'])
    ->middleware('throttle:6,1');

Route::post('/auth/login', [AuthController::class, 'login'])
    ->middleware('throttle:6,1');

Route::post('/auth/google', [GoogleAuthController::class, 'exchange'])
    ->middleware('throttle:6,1');

Route::get('/auth/google/url', [GoogleAuthController::class, 'redirectUrl'])
    ->middleware('throttle:20,1');

Route::get('/roles', [AuthController::class, 'roles']);

// Browsing does not require an account. Reads are rate limited rather than
// authenticated so the public catalogue stays linkable.
Route::middleware('throttle:120,1')->group(function (): void {
    Route::get('/posts', [PostController::class, 'index']);
    Route::get('/posts/{post}', [PostController::class, 'show'])->whereNumber('post');
    Route::get('/posts/{post}/comments', [PostController::class, 'comments'])->whereNumber('post');

    Route::get('/offers', [OfferController::class, 'index']);
    Route::get('/offers/{offer}', [OfferController::class, 'show'])->whereNumber('offer');
    Route::get('/offers/facets', [OfferController::class, 'facets']);

    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{product}', [ProductController::class, 'show'])->whereNumber('product');

    Route::get('/cours', [CoursController::class, 'index']);
    Route::get('/cours/{cours}', [CoursController::class, 'show'])->whereNumber('cours');

    Route::get('/categories', [CategoryController::class, 'index']);

    Route::get('/users/{user}', [ProfileController::class, 'show'])->whereNumber('user');

    Route::get('/search', SearchController::class);
});

// ======================================================================
// Authenticated
// ======================================================================

Route::middleware('auth:sanctum')->group(function (): void {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::get('/auth/suggestions', [PostController::class, 'suggestions']);

    // ---- Own profile -------------------------------------------------
    Route::patch('/auth/me', [ProfileController::class, 'update']);
    Route::post('/auth/me/photo', [ProfileController::class, 'update']);

    // ---- Dashboard ---------------------------------------------------
    Route::get('/dashboard/summary', [DashboardController::class, 'summary']);
    Route::get('/dashboard/widgets', [DashboardController::class, 'widgets']);
    Route::get('/dashboard/enrolled-cours', [CoursController::class, 'enrolled']);

    // ---- Presence ----------------------------------------------------
    Route::post('/users/{user}/visit', [ProfileController::class, 'registerVisit'])
        ->whereNumber('user')
        ->middleware('throttle:60,1');
});

// ======================================================================
// Authenticated and not suspended
// ======================================================================

Route::middleware(['auth:sanctum', 'active'])->group(function (): void {

    // ---- Posts -------------------------------------------------------
    Route::post('/posts', [PostController::class, 'store']);
    Route::match(['put', 'patch'], '/posts/{post}', [PostController::class, 'update'])->whereNumber('post');
    Route::delete('/posts/{post}', [PostController::class, 'destroy'])->whereNumber('post');

    // Reporting is POST, deduplicated per reporter, and rate limited: the old
    // `PUT /dashboard/{id}/report` had none of those three properties.
    Route::post('/posts/{post}/report', [PostController::class, 'report'])
        ->whereNumber('post')
        ->middleware('throttle:10,1');

    // ---- Comments ----------------------------------------------------
    Route::post('/posts/{post}/comments', [PostController::class, 'storeComment'])->whereNumber('post');
    Route::delete('/posts/{post}/comments/{comment}', [PostController::class, 'destroyComment'])
        ->whereNumber(['post', 'comment']);

    // ---- Offers ------------------------------------------------------
    Route::post('/offers', [OfferController::class, 'store']);
    Route::match(['put', 'patch'], '/offers/{offer}', [OfferController::class, 'update'])->whereNumber('offer');
    Route::delete('/offers/{offer}', [OfferController::class, 'destroy'])->whereNumber('offer');

    // ---- Applications (demandes) -------------------------------------
    Route::get('/demandes', [DemandeController::class, 'index']);
    Route::post('/offers/{offer}/demandes', [DemandeController::class, 'store'])->whereNumber('offer');
    Route::get('/demandes/{demande}', [DemandeController::class, 'show'])->whereNumber('demande');
    Route::patch('/demandes/{demande}', [DemandeController::class, 'update'])->whereNumber('demande');
    Route::delete('/demandes/{demande}', [DemandeController::class, 'destroy'])->whereNumber('demande');

    // ---- Marketplace -------------------------------------------------
    Route::post('/products', [ProductController::class, 'store']);
    Route::match(['put', 'patch'], '/products/{product}', [ProductController::class, 'update'])->whereNumber('product');
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])->whereNumber('product');
    Route::post('/products/{product}/purchase', [ProductController::class, 'purchase'])
        ->whereNumber('product')
        ->middleware('throttle:10,1');

    // ---- Courses -----------------------------------------------------
    Route::post('/cours', [CoursController::class, 'store']);
    Route::match(['put', 'patch'], '/cours/{cours}', [CoursController::class, 'update'])->whereNumber('cours');
    Route::delete('/cours/{cours}', [CoursController::class, 'destroy'])->whereNumber('cours');
    Route::post('/cours/{cours}/enrol', [CoursController::class, 'enrol'])->whereNumber('cours');
    Route::delete('/cours/{cours}/enrol', [CoursController::class, 'unenrol'])->whereNumber('cours');

    // ---- Chat --------------------------------------------------------
    Route::get('/messages/threads', [MessageController::class, 'threads']);
    Route::get('/messages/{user}', [MessageController::class, 'show'])->whereNumber('user');
    Route::post('/messages', [MessageController::class, 'store']);
    Route::delete('/messages/{message}', [MessageController::class, 'destroy'])->whereNumber('message');
    Route::post('/presence/online', [MessageController::class, 'presence']);
    Route::post('/presence/away', [MessageController::class, 'away']);

    // ---- Categories (authenticated read, admin write) ---------------
    Route::get('/categories/manage', [CategoryController::class, 'indexWithCounts']);
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::match(['put', 'patch'], '/categories/{category}', [CategoryController::class, 'update'])->whereNumber('category');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->whereNumber('category');

    // ==================================================================
    // Administration
    // ==================================================================

    Route::prefix('admin')->middleware('admin')->group(function (): void {
        Route::get('/stats', [AdminController::class, 'stats']);

        Route::get('/reports', [AdminController::class, 'reports']);
        Route::patch('/posts/{post}/moderation', [AdminController::class, 'moderatePost'])->whereNumber('post');

        Route::get('/users', [AdminController::class, 'users']);
        Route::patch('/users/{user}/condition', [AdminController::class, 'updateCondition'])->whereNumber('user');
        Route::delete('/users/{user}', [AdminController::class, 'destroyUser'])->whereNumber('user');

        Route::get('/comments', [AdminController::class, 'comments']);
        Route::delete('/comments/{comment}', [AdminController::class, 'destroyComment'])->whereNumber('comment');
    });
});