<?php

namespace App\Http\Resources;

use App\Models\PublicationArticle;
use App\Models\PublicationChapter;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Publication
 */
class PublicationResource extends JsonResource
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
            'volume' => $this->volume,
            'issue' => $this->issue,
            'published_on' => $this->published_on->toDateString(),
            'published_label' => $this->published_on->format('F Y'),
            'page_count' => $this->page_count,
            'cover_image' => $this->cover_image,
            'pdf_url' => $this->pdf_url,
            'headline' => $this->headline,
            'description' => $this->description,
            'pages' => $this->pageUrls(),
            'chapters' => $this->whenLoaded('chapters', fn () => $this->chapters->map(fn (PublicationChapter $chapter): array => [
                'page' => $chapter->page,
                'title' => $chapter->title,
                'description' => $chapter->description,
                'is_featured' => $chapter->is_featured,
            ])),
            'articles' => $this->whenLoaded('articles', fn () => $this->articles->map(fn (PublicationArticle $article): array => [
                'section' => $article->section,
                'title' => $article->title,
                'category' => $article->category,
                'page' => $article->page,
            ])),
        ];
    }
}
