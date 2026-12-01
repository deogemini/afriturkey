<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePublicationRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:160'],
            'volume' => ['required', 'integer', 'min:1'],
            'issue' => ['required', 'integer', 'min:1'],
            'published_on' => ['required', 'date'],
            'headline' => ['nullable', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:2000'],
            'cover_file' => ['nullable', 'image', 'max:8192'],
            'pdf_file' => ['nullable', 'file', 'mimes:pdf', 'max:61440'],
            'remove_pdf' => ['boolean'],
            'is_published' => ['boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'pdf_file.mimes' => 'The magazine download must be a PDF file.',
            'pdf_file.max' => 'The PDF may not be larger than 60 MB.',
        ];
    }
}
