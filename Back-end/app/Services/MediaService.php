<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Stores uploads on the `public` disk under a per-entity folder.
 *
 * Replaces five copies of the same block in the old controllers, which:
 *  - wrote to `public_path('image')` so the API and the frontend had to share
 *    a host for media to work at all;
 *  - named files with `time()`, a 1-second resolution clock shared across every
 *    entity type, so two uploads in the same second overwrote each other;
 *  - never deleted the old file when a listing's photo was replaced or the
 *    listing was destroyed.
 */
class MediaService
{
    public const DISK = 'public';

    /**
     * @return string|null The stored relative path, or null when nothing was uploaded.
     */
    public function store(?UploadedFile $file, string $folder): ?string
    {
        if ($file === null || ! $file->isValid()) {
            return null;
        }

        $extension = strtolower($file->getClientOriginalExtension() ?: $file->guessExtension() ?: 'jpg');
        $name = Str::uuid()->toString().'.'.$extension;

        $file->storeAs($folder, $name, self::DISK);

        return $folder.'/'.$name;
    }

    /**
     * Replaces `$previous`, deleting the bytes it pointed at.
     *
     * @param  string|null  $previous  Raw column value.
     * @param  string  $folder  The entity folder, e.g. `products`.
     */
    public function replace(?UploadedFile $file, string $folder, ?string $previous): ?string
    {
        $stored = $this->store($file, $folder);

        if ($stored !== null && filled($previous)) {
            $this->delete($previous, $folder);
        }

        return $stored ?? $previous;
    }

    /**
     * Deletes a stored file. Silently ignores values that are absolute URLs
     * (Google avatars) or that predate the move to the public disk.
     */
    public function delete(?string $path, string $folder): void
    {
        if (blank($path) || preg_match('#^https?://#i', $path) === 1) {
            return;
        }

        // Values stored before the move are bare filenames rather than paths.
        $relative = str_starts_with($path, $folder.'/') ? $path : $folder.'/'.ltrim($path, '/');

        Storage::disk(self::DISK)->delete($relative);
    }
}