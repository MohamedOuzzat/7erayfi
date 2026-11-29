<?php

namespace App\Models\Concerns;

use Illuminate\Support\Facades\Storage;

/**
 * Resolves a stored media column into an absolute URL the Next.js frontend can
 * render directly.
 *
 * Uploads live on the `public` disk (`storage/app/public/...`, served at
 * `/storage/...`) so the API can be deployed on a different host from the
 * frontend. Two legacy cases are still handled:
 *
 *  - Google OAuth writes a full remote URL into `profile_photo`.
 *  - Rows created before the migration still hold a bare filename whose bytes
 *    sit in `public/image/`.
 */
trait ResolvesMediaUrl
{
    /**
     * @param  string|null  $path  The raw column value.
     * @param  string  $prefix  Folder on the public disk to probe.
     */
    protected function resolveMediaUrl(?string $path, string $prefix = 'images'): ?string
    {
        if ($path === null || $path === '') {
            return null;
        }

        if (preg_match('#^https?://#i', $path)) {
            return $path;
        }

        $relative = $prefix.'/'.ltrim($path, '/');

        if (Storage::disk('public')->exists($relative)) {
            return Storage::disk('public')->url($relative);
        }

        // Legacy rows: bytes still sitting in public/image/.
        return asset('image/'.basename($path));
    }
}