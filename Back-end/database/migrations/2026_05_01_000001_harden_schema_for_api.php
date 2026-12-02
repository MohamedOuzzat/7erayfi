<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Closes the schema gaps found while converting the monolith to an API.
 *
 * - `demandes.status` did not exist while the UI already rendered
 *   "En attente" / "En cours" / "Terminées" and offered a "Refuser" action.
 * - `demandes.message` is the applicant's cover note, shown on the card.
 * - `users.google_id` was nullable but never unique (OAuth first-login race).
 * - Money columns were FLOAT; they are DECIMAL(10,2) now.
 * - Every column the API filters/sorts on was missing an index, most critically
 *   the chat hot path `(sender_id, receiver_id, created_at)`.
 */
return new class extends Migration
{
    public function up(): void
    {
        // ------------------------------------------------------------------
        // Demandes: explicit lifecycle + applicant message
        // ------------------------------------------------------------------
        Schema::table('demandes', function (Blueprint $table) {
            // varchar(32), not the default 255: this column holds one of six
            // DemandeStatus values. A 255-char utf8mb4 column is 1020 bytes,
            // which combined with receiver_id exceeded the 1000-byte key limit
            // this schema was originally created under (MyISAM).
            $table->string('status', 32)->default('pending')->after('offer_id');
            $table->text('message')->nullable()->after('status');
            $table->timestamp('responded_at')->nullable()->after('message');

            $table->index(['receiver_id', 'status'], 'demandes_receiver_status_index');
            $table->index(['sender_id', 'status'], 'demandes_sender_status_index');
            $table->foreign('offer_id')->references('id')->on('offers')->cascadeOnDelete();
        });

        // ------------------------------------------------------------------
        // Users: unique google subject, decouple balance from float
        //
        // NOTE on `->change()`: Laravel 11+ rebuilds the column from exactly
        // what is written here, so any modifier left out is dropped. `solde`
        // was `float NOT NULL DEFAULT 0`, hence the explicit nullable(false).
        // ------------------------------------------------------------------
        Schema::table('users', function (Blueprint $table) {
            $table->unique('google_id');
            $table->decimal('solde', 12, 2)->default(0)->nullable(false)->change();
            $table->index('condition');
        });

        // ------------------------------------------------------------------
        // Money columns -> DECIMAL. `products.price` was `float NOT NULL`.
        // ------------------------------------------------------------------
        Schema::table('offers', function (Blueprint $table) {
            $table->decimal('salaire', 12, 2)->nullable()->change();
            $table->index(['status', 'end_date'], 'offers_status_end_date_index');
            $table->index('ville');
            $table->index('salaire');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->decimal('price', 12, 2)->nullable(false)->change();
            $table->index(['status', 'created_at'], 'products_status_created_index');
            $table->index('price');
        });

        // `orders.status` was enum('waiting','canceld','active') — note the
        // typo in the legacy value. Converting to VARCHAR is what lets the API
        // write a correctly spelled 'cancelled'; `OrderStatus` is the single
        // authority from then on.
        Schema::table('orders', function (Blueprint $table) {
            $table->string('status')->default('waiting')->nullable(false)->change();
            $table->index('status');
        });

        // ------------------------------------------------------------------
        // Chat hot path: was a full table scan on every poll
        // ------------------------------------------------------------------
        Schema::table('messages', function (Blueprint $table) {
            $table->index(['sender_id', 'receiver_id', 'created_at'], 'messages_thread_index');
        });

        // ------------------------------------------------------------------
        // Feed filters and abuse queries
        // ------------------------------------------------------------------
        Schema::table('posts', function (Blueprint $table) {
            $table->index(['created_at', 'id'], 'posts_created_id_index');
            $table->index('report_count');
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->string('name')->nullable()->change();
        });

        // ------------------------------------------------------------------
        // Uploads move off `public/` so the API can be hosted separately from
        // the Next.js app and still serve media.
        // ------------------------------------------------------------------
        Schema::table('posts', function (Blueprint $table) {
            $table->string('video_URL')->nullable()->change();
        });

        // A post and a course may now be reported/deleted independently of the
        // admin threshold that was hardcoded to `report_count > 6`.
        Schema::table('posts', function (Blueprint $table) {
            $table->boolean('hidden')->default(false)->after('report_count');
            $table->index('hidden');
        });
    }

    public function down(): void
    {
        Schema::table('posts', function (Blueprint $table) {
            $table->dropIndex('posts_hidden_index');
            $table->dropIndex('posts_created_id_index');
            $table->dropIndex('report_count');
            $table->dropColumn('hidden');
        });

        Schema::table('messages', function (Blueprint $table) {
            $table->dropIndex('messages_thread_index');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->dropIndex(['status']);
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex('products_status_created_index');
            $table->dropIndex('price');
            $table->float('price')->nullable(false)->change();
        });

        Schema::table('offers', function (Blueprint $table) {
            $table->dropIndex(['status', 'end_date'], 'offers_status_end_date_index');
            $table->dropIndex('ville');
            $table->dropIndex('salaire');
            $table->float('salaire')->nullable()->change();
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex('condition');
            $table->dropUnique(['google_id']);
            $table->float('solde')->default(0)->nullable(false)->change();
        });

        Schema::table('demandes', function (Blueprint $table) {
            $table->dropForeign(['offer_id']);
            $table->dropIndex('demandes_receiver_status_index');
            $table->dropIndex('demandes_sender_status_index');
            $table->dropColumn(['status', 'message', 'responded_at']);
        });
    }
};