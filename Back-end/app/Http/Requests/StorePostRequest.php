<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;

class StorePostRequest extends FormRequest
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
            'description' => ['required', 'string', 'max:5000'],
            'photo' => ['sometimes', 'nullable', File::image()->max('3mb')],
            'video_url' => ['sometimes', 'nullable', 'url:https', 'max:191'],
            // `category_id` existed on the column and in `$fillable` but was
            // never validated, so it could not be set through the form.
            'category_id' => ['sometimes', 'nullable', Rule::exists('categories', 'id')],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'photo' => 'image',
            'video_url' => 'video link',
        ];
    }
}