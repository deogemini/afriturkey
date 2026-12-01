<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveTeamMemberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return (bool) $this->user()?->is_admin;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'role' => ['required', 'string', 'max:160'],
            'initials' => ['required', 'string', 'max:4'],
            'team_group' => ['required', Rule::in(['leadership', 'clinical', 'operations'])],
            'category' => ['nullable', 'string', 'max:120'],
            'photo_file' => ['nullable', 'image', 'max:8192'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:999'],
            'is_active' => ['boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'team_group.in' => 'Choose leadership, clinical or operations.',
            'photo_file.image' => 'The profile photo must be an image.',
        ];
    }
}
