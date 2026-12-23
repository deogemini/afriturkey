<?php

namespace App\Http\Requests\Admin;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveClinicalCaseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return (bool) $this->user()?->is_admin;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'slug' => ['required', 'alpha_dash', 'max:120', Rule::unique('clinical_cases', 'slug')->ignore($this->route('clinical_case'))],
            'title' => ['required', 'string', 'max:200'],
            'category' => ['required', 'string', 'max:120'],
            'label' => ['nullable', 'string', 'max:120'],
            'summary' => ['nullable', 'string', 'max:1000'],
            'image_file' => ['nullable', 'image', 'max:8192'],
            'image_alt' => ['nullable', 'string', 'max:255'],
            'secondary_image_file' => ['nullable', 'image', 'max:8192'],
            'secondary_image_alt' => ['nullable', 'string', 'max:255'],
            'secondary_image_label' => ['nullable', 'string', 'max:40'],
            'layout' => ['required', Rule::in(['bilateral', 'endodontic', 'illustration', 'brief-photo', 'paired-photo', 'anterior', 'placeholder'])],
            'section' => ['required', Rule::in(['featured', 'more'])],
            'url' => ['nullable', 'string', 'max:255'],
            'cta_label' => ['nullable', 'string', 'max:120'],
            'has_full_journey' => ['boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:999'],
            'is_published' => ['boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'slug.unique' => 'Another case already uses this slug.',
            'slug.alpha_dash' => 'The slug may only contain letters, numbers, dashes and underscores.',
            'layout.in' => 'Please choose a valid card layout.',
        ];
    }
}
