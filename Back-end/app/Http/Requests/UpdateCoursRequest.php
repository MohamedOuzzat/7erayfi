<?php

namespace App\Http\Requests;

class UpdateCoursRequest extends StoreCoursRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'string', 'max:191'],
            'article' => ['sometimes', 'string', 'max:20000'],
            'photo' => ['sometimes', 'nullable', \Illuminate\Validation\Rules\File::image()->max('3mb')],
            'category_id' => ['sometimes', \Illuminate\Validation\Rule::exists('categories', 'id')],
        ];
    }
}