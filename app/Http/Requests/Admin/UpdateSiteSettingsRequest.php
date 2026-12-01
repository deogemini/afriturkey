<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSiteSettingsRequest extends FormRequest
{
    /**
     * Settings the admin panel may edit.
     *
     * @var list<string>
     */
    public const KEYS = [
        'clinic_name', 'tagline', 'phone', 'phone_href', 'whatsapp_url', 'email', 'building',
        'address_line_1', 'address_line_2', 'area', 'maps_search_url', 'maps_directions_url',
        'maps_embed_url', 'footer_text',
    ];

    public function authorize(): bool
    {
        return (bool) $this->user()?->is_admin;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = collect(self::KEYS)->mapWithKeys(fn (string $key): array => [$key => ['nullable', 'string', 'max:1000']])->all();

        return [
            ...$rules,
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['required', 'string', 'max:40'],
            'clinic_name' => ['required', 'string', 'max:160'],
            'logo_file' => ['nullable', 'image', 'max:4096'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'email.required' => 'The clinic email address is required.',
            'phone.required' => 'The clinic phone number is required.',
            'logo_file.image' => 'The logo must be an image.',
        ];
    }
}
