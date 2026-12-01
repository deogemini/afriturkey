<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\ClinicalCase
 */
class ClinicalCaseResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'slug' => $this->slug,
            'title' => $this->title,
            'category' => $this->category,
            'label' => $this->label,
            'summary' => $this->summary,
            'image' => $this->image,
            'image_alt' => $this->image_alt,
            'layout' => $this->layout,
            'section' => $this->section,
            'url' => $this->url,
            'cta_label' => $this->cta_label,
            'has_full_journey' => $this->has_full_journey,
        ];
    }
}
