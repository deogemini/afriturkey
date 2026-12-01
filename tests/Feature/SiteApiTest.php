<?php

namespace Tests\Feature;

use App\Models\ClinicalCase;
use App\Models\Publication;
use App\Models\PublicationArticle;
use App\Models\PublicationChapter;
use App\Models\Service;
use App\Models\TeamMember;
use Database\Seeders\SiteContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SiteApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_spa_routes_render_the_react_shell(): void
    {
        foreach (['/', '/about', '/privacy-policy', '/services/implants', '/cases/all-on-4', '/unknown-page'] as $uri) {
            $this->get($uri)->assertOk()->assertSee('<div id="app"></div>', false);
        }
    }

    public function test_site_endpoint_returns_settings_hours_and_gallery(): void
    {
        $this->seed(SiteContentSeeder::class);

        $this->getJson('/api/site')
            ->assertOk()
            ->assertJsonPath('data.settings.phone', '+255 679 505 500')
            ->assertJsonCount(4, 'data.opening_hours')
            ->assertJsonPath('data.opening_hours.3.is_closed', true)
            ->assertJsonCount(5, 'data.gallery');
    }

    public function test_services_are_listed_in_order_and_inactive_ones_hidden(): void
    {
        Service::factory()->create(['slug' => 'second', 'sort_order' => 2]);
        Service::factory()->create(['slug' => 'first', 'sort_order' => 1]);
        Service::factory()->create(['slug' => 'hidden', 'is_active' => false]);

        $this->getJson('/api/services')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.slug', 'first')
            ->assertJsonPath('data.1.slug', 'second');
    }

    public function test_single_service_is_found_by_slug(): void
    {
        Service::factory()->create(['slug' => 'implants', 'name' => 'Dental Implants']);
        Service::factory()->create(['slug' => 'retired', 'is_active' => false]);

        $this->getJson('/api/services/implants')->assertOk()->assertJsonPath('data.name', 'Dental Implants');
        $this->getJson('/api/services/retired')->assertNotFound();
        $this->getJson('/api/services/does-not-exist')->assertNotFound();
    }

    public function test_team_excludes_inactive_members(): void
    {
        TeamMember::factory()->count(2)->create();
        TeamMember::factory()->create(['is_active' => false]);

        $this->getJson('/api/team')->assertOk()->assertJsonCount(2, 'data');
    }

    public function test_cases_exclude_unpublished_entries(): void
    {
        ClinicalCase::factory()->create(['slug' => 'live']);
        ClinicalCase::factory()->create(['slug' => 'draft', 'is_published' => false]);

        $this->getJson('/api/cases')->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.slug', 'live');
    }

    public function test_publications_include_chapters_articles_and_page_urls(): void
    {
        $publication = Publication::factory()->create(['page_count' => 3]);
        PublicationChapter::factory()->for($publication)->create(['page' => 1, 'title' => 'Cover']);
        PublicationArticle::factory()->for($publication)->create(['page' => 2, 'section' => 'research']);
        Publication::factory()->create(['is_published' => false]);

        $this->getJson('/api/publications')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.pages.0', '/images/magazine/page-001.webp')
            ->assertJsonPath('data.0.pages.2', '/images/magazine/page-003.webp')
            ->assertJsonPath('data.0.chapters.0.title', 'Cover')
            ->assertJsonPath('data.0.articles.0.section', 'research');
    }

    public function test_full_seeder_loads_all_website_content(): void
    {
        $this->seed(SiteContentSeeder::class);

        $this->assertSame(6, Service::query()->count());
        $this->assertSame(10, TeamMember::query()->count());
        $this->assertSame(7, ClinicalCase::query()->count());
        $this->assertSame(122, Publication::query()->first()->page_count);
    }
}
