<?php

namespace App\Models;

use Database\Factories\GallerySlideFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'aria_label', 'dot_label', 'image', 'image_alt', 'sort_order', 'is_active'])]
class GallerySlide extends Model
{
    /** @use HasFactory<GallerySlideFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['is_active' => 'boolean', 'sort_order' => 'integer'];
    }
}
