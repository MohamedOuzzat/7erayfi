<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;

class StoreCoursRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:191'],
            'article' => ['required', 'string', 'max:20000'],
            // The column is named `url` but has always held an upload.
            'photo' => ['sometimes', 'nullable', File::image()->max('3mb')],
            'category_id' => ['required', Rule::exists('categories', 'id')],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'article' => 'lesson content',
            'photo' => 'image',
        ];
    }
}