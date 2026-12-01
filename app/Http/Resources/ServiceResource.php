<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Service
 */
class ServiceResource extends JsonResource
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
            'name' => $this->name,
            'summary' => $this->summary,
            'photo_description' => $this->photo_description,
            'image' => $this->image,
            'image_alt' => $this->image_alt,
            'preview_class' => $this->preview_class,
            'badge' => $this->badge,
            'is_enlargeable' => $this->is_enlargeable,
            'enlarge_label' => $this->enlarge_label,
            'enlarge_note' => $this->enlarge_note,
            'case_url' => $this->case_url,
            'case_label' => $this->case_label,
        ];
    }
}
