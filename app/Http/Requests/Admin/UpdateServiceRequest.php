<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateServiceRequest extends FormRequest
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
            'summary' => ['required', 'string', 'max:255'],
            'photo_description' => ['nullable', 'string', 'max:255'],
            'image_file' => ['nullable', 'image', 'max:8192'],
            'image_alt' => ['required', 'string', 'max:255'],
            'badge' => ['required', 'string', 'max:80'],
            'is_enlargeable' => ['boolean'],
            'enlarge_label' => ['nullable', 'string', 'max:255'],
            'enlarge_note' => ['nullable', 'string', 'max:255'],
            'case_url' => ['nullable', 'string', 'max:255'],
            'case_label' => ['nullable', 'string', 'max:120'],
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
            'image_file.image' => 'The service photo must be an image (JPG, PNG or WebP).',
            'image_file.max' => 'The service photo may not be larger than 8 MB.',
        ];
    }
}
