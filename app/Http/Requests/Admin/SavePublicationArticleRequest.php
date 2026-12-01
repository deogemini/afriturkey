<?php

namespace App\Http\Requests\Admin;

use App\Models\Publication;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SavePublicationArticleRequest extends FormRequest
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
            'section' => ['required', Rule::in(['research', 'case'])],
            'page' => ['required', 'integer', 'min:1', 'max:'.$publication->page_count],
            'title' => ['required', 'string', 'max:200'],
            'category' => ['required', 'string', 'max:80'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:999'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'section.in' => 'Choose “Research” or “Clinical case”.',
            'page.max' => 'This issue only has :max pages.',
            'title.required' => 'Please enter the article title.',
            'category.required' => 'Please enter a specialty, e.g. Endodontics.',
        ];
    }
}
