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
 *
 * On databases created fresh (e.g. PostgreSQL), the original migrations already
 * create these constraints, so each one is only added if it does not exist yet.
 */
return new class extends Migration
{
    private function hasFk(string $table, string $name): bool
    {
        return collect(Schema::getForeignKeys($table))
            ->contains(fn ($fk) => $fk['name'] === $name);
    }

    private function addFk(string $table, string $column, string $refTable, string $onDelete): void
    {
        if ($this->hasFk($table, "{$table}_{$column}_foreign")) {
            return;
        }

        Schema::table($table, function (Blueprint $blueprint) use ($column, $refTable, $onDelete) {
            $fk = $blueprint->foreign($column)->references('id')->on($refTable);
            $onDelete === 'cascade' ? $fk->cascadeOnDelete() : $fk->nullOnDelete();
        });
    }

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
        $this->addFk('users', 'role_id', 'roles', 'null');

        $this->addFk('posts', 'user_id', 'users', 'cascade');
        $this->addFk('posts', 'category_id', 'categories', 'null');

        $this->addFk('comments', 'post_id', 'posts', 'cascade');
        $this->addFk('comments', 'user_id', 'users', 'cascade');

        $this->addFk('cours', 'user_id', 'users', 'cascade');
        $this->addFk('cours', 'category_id', 'categories', 'null');

        $this->addFk('offers', 'user_id', 'users', 'cascade');
        $this->addFk('offers', 'category_id', 'categories', 'null');

        $this->addFk('orders', 'user_id', 'users', 'cascade');

        $this->addFk('products', 'user_id', 'users', 'null');
        $this->addFk('products', 'order_id', 'orders', 'null');
        $this->addFk('products', 'category_id', 'categories', 'null');

        // offer_id is intentionally omitted: it already has a constraint
        // from 2026_05_01_000001.
        $this->addFk('demandes', 'sender_id', 'users', 'cascade');
        $this->addFk('demandes', 'receiver_id', 'users', 'cascade');

        $this->addFk('messages', 'sender_id', 'users', 'cascade');
        $this->addFk('messages', 'receiver_id', 'users', 'cascade');

        $this->addFk('post_reports', 'post_id', 'posts', 'cascade');
        $this->addFk('post_reports', 'user_id', 'users', 'cascade');

        $this->addFk('cours_enrollments', 'cours_id', 'cours', 'cascade');
        $this->addFk('cours_enrollments', 'user_id', 'users', 'cascade');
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
            foreach ($columns as $column) {
                if (! $this->hasFk($table, "{$table}_{$column}_foreign")) {
                    continue;
                }

                Schema::table($table, function (Blueprint $blueprint) use ($column): void {
                    $blueprint->dropForeign([$column]);
                });
            }
        }
    }
};
