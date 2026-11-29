<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends StorePostRequest
{
    /**
     * PATCH semantics: anything omitted is left untouched, so every field that
     * currently exists as `required` becomes `sometimes`.
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'string', 'max:191'],
            'description' => ['sometimes', 'string', 'max:5000'],
            'photo' => ['sometimes', 'nullable', \Illuminate\Validation\Rules\File::image()->max('3mb')],
            'video_url' => ['sometimes', 'nullable', 'url:https', 'max:191'],
            'category_id' => ['sometimes', 'nullable', \Illuminate\Validation\Rule::exists('categories', 'id')],
        ];
    }
}