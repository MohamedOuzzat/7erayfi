<?php

namespace App\Http\Requests;

use App\Enums\DemandeStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateDemandeRequest extends FormRequest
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
            'status' => [
                'required',
                Rule::enum(DemandeStatus::class)->only(array_map(
                    fn (DemandeStatus $s) => $s->value,
                    DemandeStatus::cases()
                )),
            ],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'status.in' => 'That is not a valid status for an application.',
        ];
    }
}