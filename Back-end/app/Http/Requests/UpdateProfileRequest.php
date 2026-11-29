<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\File;

class UpdateProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'required', 'string', 'min:2', 'max:120'],
            'biographie' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'localisation' => ['sometimes', 'nullable', 'string', 'max:120'],
            'phone_number' => ['sometimes', 'nullable', 'string', 'max:40', 'regex:/^[0-9+\-\s()]+$/'],
            'status' => ['sometimes', \Illuminate\Validation\Rule::in(['artisan', 'client'])],
            'profile_photo' => ['sometimes', 'nullable', File::image()->max('3mb')],
        ];
    }

    /**
     * Email is intentionally absent: it is the identity key and changing it
     * would require re-verification the API does not implement yet.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'profile_photo' => 'avatar',
            'biographie' => 'bio',
        ];
    }
}