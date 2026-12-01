<?php

namespace App\Http\Requests\Admin;

use App\Models\Publication;
use Illuminate\Foundation\Http\FormRequest;

class SavePublicationChapterRequest extends FormRequest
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
        /** @var Publication $publication */
        $publication = $this->route('publication');

        return [
            'page' => ['required', 'integer', 'min:1', 'max:'.$publication->page_count],
            'title' => ['required', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:999'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'page.max' => 'This issue only has :max pages.',
            'title.required' => 'Please enter the chapter title.',
        ];
    }
}
