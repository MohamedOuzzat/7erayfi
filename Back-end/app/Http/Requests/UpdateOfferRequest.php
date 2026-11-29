<?php

namespace App\Http\Requests;

class UpdateOfferRequest extends StoreOfferRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'string', 'max:191'],
            'description' => ['sometimes', 'string', 'max:5000'],
            'ville' => ['sometimes', 'nullable', 'string', 'max:120'],
            'salaire' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999'],
            'photo' => ['sometimes', 'nullable', \Illuminate\Validation\Rules\File::image()->max('3mb')],
            'category_id' => ['sometimes', 'nullable', \Illuminate\Validation\Rule::exists('categories', 'id')],
            'start_date' => ['sometimes', 'date'],
            'end_date' => ['sometimes', 'date', 'after:start_date'],
        ];
    }
}