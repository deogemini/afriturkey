<?php

namespace App\Models;

use Database\Factories\ServiceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['slug', 'name', 'summary', 'photo_description', 'image', 'image_alt', 'preview_class', 'badge', 'is_enlargeable', 'enlarge_label', 'enlarge_note', 'case_url', 'case_label', 'sort_order', 'is_active'])]
class Service extends Model
{
    /** @use HasFactory<ServiceFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['is_enlargeable' => 'boolean', 'is_active' => 'boolean', 'sort_order' => 'integer'];
    }
}
