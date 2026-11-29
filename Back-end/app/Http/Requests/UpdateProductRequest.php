<?php

namespace App\Http\Requests;

class UpdateProductRequest extends StoreProductRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:191'],
            'description' => ['sometimes', 'string', 'max:5000'],
            'price' => ['sometimes', 'numeric', 'min:1', 'max:9999999'],
            'photo' => ['sometimes', 'nullable', \Illuminate\Validation\Rules\File::image()->max('3mb')],
            'category_id' => ['sometimes', 'nullable', \Illuminate\Validation\Rule::exists('categories', 'id')],
        ];
    }
}