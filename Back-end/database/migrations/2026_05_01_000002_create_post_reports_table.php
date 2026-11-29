<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `posts.report_count` was incremented by `PUT /dashboard/{id}/report` with no
 * per-user dedupe and no rate limit, so a single account could flag a post to
 * the admin queue. This table records one row per (post, reporter) and the
 * controller refuses duplicates.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('post_reports', function (Blueprint $table) {
            // Engine is pinned explicitly: this MySQL server defaults to MyISAM,
            // which has no transactions and a 1000-byte index key limit. A
            // migration must not silently inherit a server default that breaks
            // the guarantees the application relies on.
            $table->engine = 'InnoDB';

            $table->id();
            $table->foreignId('post_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->text('reason')->nullable();
            $table->timestamps();

            $table->unique(['post_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('post_reports');
    }
};