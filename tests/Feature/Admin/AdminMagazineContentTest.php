<?php

namespace Tests\Feature\Admin;

use App\Models\Publication;
use App\Models\PublicationArticle;
use App\Models\PublicationChapter;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminMagazineContentTest extends TestCase
{
    use RefreshDatabase;

    private Publication $publication;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
        $this->publication = Publication::factory()->create(['page_count' => 122]);
    }

    public function test_chapters_are_listed_by_page(): void
    {
        PublicationChapter::factory()->for($this->publication)->create(['page' => 47, 'title' => 'Clinical Cases', 'sort_order' => 1]);
        PublicationChapter::factory()->for($this->publication)->create(['page' => 1, 'title' => 'Cover', 'sort_order' => 9]);

        $this->getJson("/admin-api/publications/{$this->publication->id}/chapters")
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.title', 'Cover');
    }

    public function test_chapter_can_be_created_updated_and_deleted(): void
    {
        $base = "/admin-api/publications/{$this->publication->id}/chapters";

        $this->postJson($base, ['title' => 'Patient Education', 'page' => 111, 'sort_order' => 9, 'is_featured' => true, 'description' => 'Everyday care.'])
            ->assertCreated()
            ->assertJsonPath('data.title', 'Patient Education');

        $chapter = PublicationChapter::query()->firstOrFail();

        $this->putJson("{$base}/{$chapter->id}", ['title' => 'Patient Education & Tips', 'page' => 112, 'sort_order' => 9, 'is_featured' => false])->assertOk();
        $this->assertSame(112, $chapter->fresh()->page);
        $this->assertFalse($chapter->fresh()->is_featured);

        $this->deleteJson("{$base}/{$chapter->id}")->assertOk();
        $this->assertModelMissing($chapter);
    }

    public function test_chapter_page_must_exist_in_the_issue(): void
    {
        $this->postJson("/admin-api/publications/{$this->publication->id}/chapters", ['title' => 'Beyond', 'page' => 123, 'sort_order' => 1])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('page')
            ->assertJsonPath('errors.page.0', 'This issue only has 122 pages.');
    }

    public function test_article_can_be_created_updated_and_deleted(): void
    {
        $base = "/admin-api/publications/{$this->publication->id}/articles";

        $this->postJson($base, ['section' => 'case', 'title' => 'Sinus Lift Case', 'category' => 'Implantology', 'page' => 100, 'sort_order' => 20])
            ->assertCreated();

        $article = PublicationArticle::query()->firstOrFail();
        $this->putJson("{$base}/{$article->id}", ['section' => 'research', 'title' => 'Sinus Lift Study', 'category' => 'Implantology', 'page' => 100, 'sort_order' => 20])
            ->assertOk()
            ->assertJsonPath('data.section', 'research');

        $this->getJson('/api/publications')->assertJsonPath('data.0.articles.0.title', 'Sinus Lift Study');

        $this->deleteJson("{$base}/{$article->id}")->assertOk();
        $this->assertModelMissing($article);
    }

    public function test_article_validation(): void
    {
        $this->postJson("/admin-api/publications/{$this->publication->id}/articles", ['section' => 'opinion', 'page' => 0])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['section', 'title', 'category', 'page', 'sort_order']);
    }

    public function test_items_from_another_issue_cannot_be_edited_through_this_issue(): void
    {
        $other = Publication::factory()->create();
        $foreignChapter = PublicationChapter::factory()->for($other)->create();
        $foreignArticle = PublicationArticle::factory()->for($other)->create();

        $this->putJson("/admin-api/publications/{$this->publication->id}/chapters/{$foreignChapter->id}", ['title' => 'X', 'page' => 1, 'sort_order' => 1])->assertNotFound();
        $this->deleteJson("/admin-api/publications/{$this->publication->id}/articles/{$foreignArticle->id}")->assertNotFound();
    }

    public function test_guests_cannot_manage_magazine_contents(): void
    {
        auth()->logout();

        $this->getJson("/admin-api/publications/{$this->publication->id}/chapters")->assertUnauthorized();
        $this->postJson("/admin-api/publications/{$this->publication->id}/articles", [])->assertUnauthorized();
    }
}
