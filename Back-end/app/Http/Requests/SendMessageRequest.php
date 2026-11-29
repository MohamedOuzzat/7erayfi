<?php

namespace App\Http\Requests;

use App\Enums\UserCondition;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SendMessageRequest extends FormRequest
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
            'receiver_id' => [
                'required',
                'integer',
                // The receiver must be a real, active account...
                Rule::exists('users', 'id')->where('condition', UserCondition::Active->value),
                // ...and can never be the sender.
                Rule::notIn([$this->user()?->getKey()]),
            ],
            'message' => ['required', 'string', 'max:2000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'receiver_id.exists' => 'That member is no longer available.',
            'receiver_id.not_in' => 'You cannot send a message to yourself.',
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('receiver_id')) {
            $this->merge(['receiver_id' => (int) $this->input('receiver_id')]);
        }
    }
}