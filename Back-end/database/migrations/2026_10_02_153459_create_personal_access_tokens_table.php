<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Sanctum's published `personal_access_tokens` migration, with two local
 * adjustments:
 *
 *  1. The engine is pinned to InnoDB. This MySQL server reports
 *     `default_storage_engine = MyISAM`, and MyISAM cannot enforce foreign keys
 *     or participate in transactions.
 *
 *  2. `tokenable_type` is varchar(100) rather than Laravel's default 255. A
 *     morph map key is a class name, never 255 characters, and the shorter
 *     column keeps `tokenable_type, tokenable_id` well inside the index key
 *     limit of any storage engine.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('personal_access_tokens', function (Blueprint $table) {
            $table->engine = 'InnoDB';

            $table->id();
            $table->string('tokenable_type', 100);
            $table->unsignedBigInteger('tokenable_id');
            $table->text('name');
            $table->string('token', 64)->unique();
            $table->text('abilities')->nullable();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable()->index();
            $table->timestamps();

            $table->index(['tokenable_type', 'tokenable_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('personal_access_tokens');
    }
};