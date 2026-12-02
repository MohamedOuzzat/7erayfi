<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Course enrolment.
 *
 * The `cours` section of the monolith had no enrolment table at all: the
 * "subscribe" button lived inside a Blade template and nothing was persisted,
 * so "my courses" could never be built. This pivot is also the data source for
 * `withCount('enrollments')` on the catalogue.
 *
 * It is deliberately *not* modelled as an `orders` row: `orders.products_id`
 * points at the `products` table, so a course cannot be attached to an order.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cours_enrollments', function (Blueprint $table) {
            // Pinned explicitly: the server default is MyISAM, which has no
            // transactions and cannot enforce this table's foreign keys.
            $table->engine = 'InnoDB';

            $table->id();
            $table->foreignId('cours_id')->constrained('cours')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamp('enrolled_at')->useCurrent();

            // Enrolment is idempotent: one row per (course, member).
            $table->unique(['cours_id', 'user_id']);
            $table->index(['user_id', 'enrolled_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cours_enrollments');
    }
};