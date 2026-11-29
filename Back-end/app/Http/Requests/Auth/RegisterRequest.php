<?php

namespace App\Http\Requests\Auth;

use App\Enums\RoleName;
use App\Models\Role;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class RegisterRequest extends FormRequest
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
            'name' => ['required', 'string', 'min:2', 'max:120'],

            // `rfc` only, deliberately not `dns`: the `dns` rule performs a live
            // MX lookup per registration attempt, which adds a network round
            // trip to an unauthenticated endpoint and rejects legitimate
            // addresses at domains that publish no MX record (example.com,
            // and plenty of small corporate domains). Uniqueness is the check
            // that actually matters here, and the unique index on
            // users.email is what enforces it under concurrency.
            'email' => ['required', 'string', 'email:rfc', 'max:191', Rule::unique('users', 'email')],

            'password' => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
            'status' => ['sometimes', Rule::in(['artisan', 'client'])],
            'localisation' => ['nullable', 'string', 'max:120'],
            'phone_number' => ['nullable', 'string', 'max:40', 'regex:/^[0-9+\-\s()]+$/'],
            'terms' => ['accepted'],
        ];
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->input('email'))) {
            $this->merge(['email' => mb_strtolower(trim($this->input('email')))]);
        }

        if (is_string($this->input('name'))) {
            $this->merge(['name' => trim($this->input('name'))]);
        }
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'terms.accepted' => 'You must accept the terms of use.',
            'password.confirmed' => 'The two passwords do not match.',
        ];
    }

    /**
     * The member role is resolved from the seeded `roles` table instead of the
     * hardcoded `role_id => 2` that every signup path used to write.
     */
    public function memberRoleId(): ?int
    {
        return Role::query()->where('status', RoleName::User->value)->value('id');
    }
}