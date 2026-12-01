<?php

namespace App\Models;

use Database\Factories\PublicationChapterFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['publication_id', 'page', 'title', 'description', 'is_featured', 'sort_order'])]
class PublicationChapter extends Model
{
    /** @use HasFactory<PublicationChapterFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['is_featured' => 'boolean', 'page' => 'integer', 'sort_order' => 'integer'];
    }

    /**
     * @return BelongsTo<Publication, $this>
     */
    public function publication(): BelongsTo
    {
        return $this->belongsTo(Publication::class);
    }
}
