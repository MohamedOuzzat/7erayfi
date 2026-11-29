<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreDemandeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * The old route was `POST /offer/{offer_id}/{sender_id}/{receiver_id}`: both
     * parties came from the URL and were never checked against the session, so
     * any member could file an application in someone else's name.
     *
     * Neither id is accepted here. The sender is the authenticated member and
     * the receiver is the offer's owner.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'message' => ['nullable', 'string', 'max:2000'],
        ];
    }
}