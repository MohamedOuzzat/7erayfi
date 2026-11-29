<?php

namespace App\Http\Resources;

use App\Models\Cours;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Full course body. Kept separate from the list resource so the article text is
 * never shipped 30 times in a paginated listing.
 *
 * @mixin Cours
 */
class CoursDetailResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return array_merge((new CoursResource($this->resource))->toArray($request), [
            'article' => $this->article,
        ]);
    }
}