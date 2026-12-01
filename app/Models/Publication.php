<?php

namespace App\Models;

use Database\Factories\PublicationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['slug', 'title', 'volume', 'issue', 'published_on', 'page_count', 'cover_image', 'pages_directory', 'pdf_url', 'headline', 'description', 'is_published'])]
class Publication extends Model
{
    /** @use HasFactory<PublicationFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['published_on' => 'date', 'is_published' => 'boolean', 'volume' => 'integer', 'issue' => 'integer', 'page_count' => 'integer'];
    }

    /**
     * @return HasMany<PublicationChapter, $this>
     */
    public function chapters(): HasMany
    {
        return $this->hasMany(PublicationChapter::class)->orderBy('sort_order');
    }

    /**
     * @return HasMany<PublicationArticle, $this>
     */
    public function articles(): HasMany
    {
        return $this->hasMany(PublicationArticle::class)->orderBy('sort_order');
    }

    /**
     * Public URLs of every page image, in reading order.
     *
     * @return list<string>
     */
    public function pageUrls(): array
    {
        return array_map(
            fn (int $page): string => '/'.trim($this->pages_directory, '/').'/page-'.str_pad((string) $page, 3, '0', STR_PAD_LEFT).'.webp',
            range(1, $this->page_count),
        );
    }
}
