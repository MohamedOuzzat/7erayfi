<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Restores referential integrity.
 *
 * Every original migration declared `->constrained()`, but the whole schema was
 * created on MyISAM, which silently ignores foreign keys. The result was a
 * database with 0 foreign keys and none of the `cascadeOnDelete()` behaviour the
 * schema implied. The same applied to `post_reports` and `cours_enrollments`,
 * which were first created while the server default engine was still MyISAM.
 *
 * The tables are InnoDB now, so the constraints can finally be created. Three
 * kinds of problem had to be resolved first:
 *
 *  1. Type mismatch. `demandes.sender_id`, `demandes.receiver_id`,
 *     `messages.sender_id` and `messages.receiver_id` were declared `integer`
 *     while `users.id` is `bigint unsigned`. MySQL requires matching types on
 *     both sides of a foreign key, so these are widened to `unsignedBigInteger`.
 *     This is a widening change only, so no stored value can be truncated.
 *
 *  2. Nullability. `cours.category_id` and `products.category_id` were created
 *     as `foreignId()->default(null)->constrained()`, which yields NOT NULL
 *     (`default(null)` does not imply nullable). A SET NULL foreign key needs a
 *     nullable column, and allowing content to exist without a category is the
 *     behaviour we want anyway.
 *
 *  3. `demandes.offer_id` already has a constraint, added by
 *     `2026_05_01_000001_harden_schema_for_api`. It is intentionally not
 *     repeated here, because MySQL rejects a duplicate constraint name.
 *
 * Every relationship was verified to contain zero orphaned rows before this
 * migration was written.
 */
return new class extends Migration
{
    public function up(): void
    {
        // ------------------------------------------------------------------
        // 1. Widen participant columns to match users.id
        // ------------------------------------------------------------------
        Schema::table('demandes', function (Blueprint $table) {
            $table->unsignedBigInteger('sender_id')->nullable(false)->change();
            $table->unsignedBigInteger('receiver_id')->nullable(false)->change();
        });

        Schema::table('messages', function (Blueprint $table) {
            $table->unsignedBigInteger('sender_id')->nullable(false)->change();
            $table->unsignedBigInteger('receiver_id')->nullable(false)->change();
        });

        // ------------------------------------------------------------------
        // 2. Allow content to exist without a category
        // ------------------------------------------------------------------
        Schema::table('cours', function (Blueprint $table) {
            $table->unsignedBigInteger('category_id')->nullable()->change();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->unsignedBigInteger('category_id')->nullable()->change();
        });

        // ------------------------------------------------------------------
        // 3. Constraints
        //
        // Member-owned rows cascade on delete so deleting an account cannot
        // orphan content. Rows that only *reference* a category or an order set
        // the reference to NULL instead, keeping the content alive.
        // ------------------------------------------------------------------
        Schema::table('users', function (Blueprint $table) {
            $table->foreign('role_id')->references('id')->on('roles')->nullOnDelete();
        });

        Schema::table('posts', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('category_id')->references('id')->on('categories')->nullOnDelete();
        });

        Schema::table('comments', function (Blueprint $table) {
            $table->foreign('post_id')->references('id')->on('posts')->cascadeOnDelete();
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::table('cours', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('category_id')->references('id')->on('categories')->nullOnDelete();
        });

        Schema::table('offers', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('category_id')->references('id')->on('categories')->nullOnDelete();
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->nullOnDelete();
            $table->foreign('order_id')->references('id')->on('orders')->nullOnDelete();
            $table->foreign('category_id')->references('id')->on('categories')->nullOnDelete();
        });

        Schema::table('demandes', function (Blueprint $table) {
            // offer_id is intentionally omitted: it already has a constraint
            // from 2026_05_01_000001.
            $table->foreign('sender_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('receiver_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::table('messages', function (Blueprint $table) {
            $table->foreign('sender_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('receiver_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::table('post_reports', function (Blueprint $table) {
            $table->foreign('post_id')->references('id')->on('posts')->cascadeOnDelete();
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::table('cours_enrollments', function (Blueprint $table) {
            $table->foreign('cours_id')->references('id')->on('cours')->cascadeOnDelete();
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        // `demandes.offer_id` is excluded: it belongs to an earlier migration.
        $keys = [
            'cours_enrollments' => ['cours_id', 'user_id'],
            'post_reports' => ['post_id', 'user_id'],
            'messages' => ['sender_id', 'receiver_id'],
            'demandes' => ['sender_id', 'receiver_id'],
            'products' => ['user_id', 'order_id', 'category_id'],
            'orders' => ['user_id'],
            'offers' => ['user_id', 'category_id'],
            'cours' => ['user_id', 'category_id'],
            'comments' => ['post_id', 'user_id'],
            'posts' => ['user_id', 'category_id'],
            'users' => ['role_id'],
        ];

        foreach ($keys as $table => $columns) {
            Schema::table($table, function (Blueprint $blueprint) use ($columns): void {
                foreach ($columns as $column) {
                    $blueprint->dropForeign([$column]);
                }
            });
        }
    }
};