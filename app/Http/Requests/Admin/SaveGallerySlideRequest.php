<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class SaveGallerySlideRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:120'],
            'aria_label' => ['required', 'string', 'max:160'],
            'dot_label' => ['required', 'string', 'max:160'],
            'image_file' => [$this->route('gallery_slide') ? 'nullable' : 'required','image', 'max:8192'],
            'image_alt' => ['required', 'string', 'max:255'],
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
            'image_file.required' => 'Please upload a photograph for the new slide.',
            'image_file.image' => 'The slide must be an image.',
        ];
    }
}
