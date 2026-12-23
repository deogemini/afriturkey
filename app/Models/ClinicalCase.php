<?php

namespace App\Models;

use Database\Factories\ClinicalCaseFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['slug', 'title', 'category', 'label', 'summary', 'image', 'image_alt', 'secondary_image', 'secondary_image_alt', 'secondary_image_label', 'layout', 'section', 'url', 'cta_label', 'has_full_journey', 'sort_order', 'is_published'])]
class ClinicalCase extends Model
{
    /** @use HasFactory<ClinicalCaseFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['has_full_journey' => 'boolean', 'is_published' => 'boolean', 'sort_order' => 'integer'];
    }
}
