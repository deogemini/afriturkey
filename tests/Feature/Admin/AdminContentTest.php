<?php

namespace Tests\Feature\Admin;

use App\Models\ClinicalCase;
use App\Models\GallerySlide;
use App\Models\OpeningHour;
use App\Models\Publication;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminContentTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_service_can_be_updated_with_a_new_photo(): void
    {
        $service = Service::factory()->create(['image' => '/images/site/original.jpg']);

        $this->put("/admin-api/services/{$service->id}", [
            'name' => 'Implants',
            'summary' => 'New summary',
            'image_alt' => 'Alt',
            'badge' => 'REAL CASE',
            'sort_order' => 1,
            'is_active' => '0',
            'image_file' => UploadedFile::fake()->image('photo.jpg'),
        ], ['Accept' => 'application/json'])->assertOk();

        $service->refresh();
        $this->assertSame('Implants', $service->name);
        $this->assertFalse($service->is_active);
        $this->assertStringStartsWith('/storage/uploads/services/', $service->image);
        Storage::disk('public')->assertExists(str_replace('/storage/', '', $service->image));
    }

    public function test_services_cannot_be_created_or_deleted(): void
    {
        $service = Service::factory()->create();

        $this->postJson('/admin-api/services', [])->assertMethodNotAllowed();
        $this->deleteJson("/admin-api/services/{$service->id}")->assertMethodNotAllowed();
    }

    public function test_team_member_crud_and_old_upload_cleanup(): void
    {
        $this->post('/admin-api/team-members', [
            'name' => 'Dr. New Person',
            'role' => 'Prosthodontist',
            'initials' => 'NP',
            'team_group' => 'leadership',
            'sort_order' => 4,
            'is_active' => '1',
            'photo_file' => UploadedFile::fake()->image('a.jpg'),
        ], ['Accept' => 'application/json'])->assertCreated();

        $member = TeamMember::query()->firstOrFail();
        $oldPhoto = str_replace('/storage/', '', $member->photo);
        Storage::disk('public')->assertExists($oldPhoto);

        $this->put("/admin-api/team-members/{$member->id}", [
            'name' => 'Dr. New Person',
            'role' => 'Senior Prosthodontist',
            'initials' => 'NP',
            'team_group' => 'leadership',
            'sort_order' => 4,
            'photo_file' => UploadedFile::fake()->image('b.jpg'),
        ], ['Accept' => 'application/json'])->assertOk();

        Storage::disk('public')->assertMissing($oldPhoto);
        $this->assertSame('Senior Prosthodontist', $member->fresh()->role);

        $this->deleteJson("/admin-api/team-members/{$member->id}")->assertOk();
        $this->assertModelMissing($member);
    }

    public function test_team_member_validation(): void
    {
        $this->postJson('/admin-api/team-members', ['team_group' => 'board'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'role', 'initials', 'team_group', 'sort_order']);
    }

    public function test_clinical_case_slug_must_be_unique_but_can_be_kept_on_update(): void
    {
        $existing = ClinicalCase::factory()->create(['slug' => 'all-on-4']);
        $payload = ['title' => 'Case', 'category' => 'Implants', 'layout' => 'brief-photo', 'section' => 'more', 'sort_order' => 1];

        $this->postJson('/admin-api/clinical-cases', [...$payload, 'slug' => 'all-on-4'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('slug');

        $this->putJson("/admin-api/clinical-cases/{$existing->id}", [...$payload, 'slug' => 'all-on-4'])->assertOk();

        $this->postJson('/admin-api/clinical-cases', [...$payload, 'slug' => 'ceramic-crowns'])->assertCreated();
        $this->assertSame(2, ClinicalCase::query()->count());
    }

    public function test_opening_hours_crud(): void
    {
        $this->postJson('/admin-api/opening-hours', ['label' => 'Sunday', 'hours' => 'Closed', 'is_closed' => true, 'sort_order' => 9])->assertCreated();
        $hour = OpeningHour::query()->firstOrFail();

        $this->putJson("/admin-api/opening-hours/{$hour->id}", ['label' => 'Sunday', 'hours' => '10:00 AM – 1:00 PM', 'is_closed' => false, 'sort_order' => 9])->assertOk();
        $this->assertFalse($hour->fresh()->is_closed);

        $this->deleteJson("/admin-api/opening-hours/{$hour->id}")->assertOk();
        $this->assertModelMissing($hour);
    }

    public function test_new_gallery_slide_requires_a_photo_but_updates_do_not(): void
    {
        $payload = ['title' => 'Lobby', 'aria_label' => 'Lobby', 'dot_label' => 'Show lobby', 'image_alt' => 'Lobby photo', 'sort_order' => 1];

        $this->postJson('/admin-api/gallery-slides', $payload)->assertUnprocessable()->assertJsonValidationErrors('image_file');

        $this->post('/admin-api/gallery-slides', [...$payload, 'image_file' => UploadedFile::fake()->image('lobby.jpg')], ['Accept' => 'application/json'])
            ->assertCreated();

        $slide = GallerySlide::query()->firstOrFail();
        $this->putJson("/admin-api/gallery-slides/{$slide->id}", [...$payload, 'title' => 'Reception'])->assertOk();
        $this->assertSame('Reception', $slide->fresh()->title);
    }

    public function test_settings_can_be_updated_including_logo(): void
    {
        SiteSetting::query()->create(['key' => 'phone', 'value' => '+255 000']);

        $this->put('/admin-api/settings', [
            'clinic_name' => 'AfriTurkiye',
            'phone' => '+255 679 505 500',
            'email' => 'info@afriturkiye.com',
            'logo_file' => UploadedFile::fake()->image('logo.png'),
            'unknown_key' => 'ignored',
        ], ['Accept' => 'application/json'])
            ->assertOk()
            ->assertJsonPath('data.phone', '+255 679 505 500');

        $this->assertNull(SiteSetting::query()->where('key', 'unknown_key')->first());
        $this->assertStringStartsWith('/storage/uploads/branding/', SiteSetting::query()->where('key', 'logo')->value('value'));
    }

    public function test_settings_validation(): void
    {
        $this->putJson('/admin-api/settings', ['email' => 'nope'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'phone', 'clinic_name']);
    }

    public function test_publication_pdf_can_be_uploaded_and_removed(): void
    {
        $publication = Publication::factory()->create();
        $payload = ['title' => 'Magazine', 'volume' => 1, 'issue' => 1, 'published_on' => '2026-10-01'];

        $this->put("/admin-api/publications/{$publication->id}", [
            ...$payload,
            'pdf_file' => UploadedFile::fake()->create('issue.pdf', 500, 'application/pdf'),
        ], ['Accept' => 'application/json'])->assertOk();

        $pdf = $publication->fresh()->pdf_url;
        $this->assertStringEndsWith('.pdf', $pdf);
        $this->getJson('/api/publications')->assertJsonPath('data.0.pdf_url', $pdf);

        $this->putJson("/admin-api/publications/{$publication->id}", [...$payload, 'remove_pdf' => true])->assertOk();
        $this->assertNull($publication->fresh()->pdf_url);
        Storage::disk('public')->assertMissing(str_replace('/storage/', '', $pdf));
    }

    public function test_publication_rejects_non_pdf_files(): void
    {
        $publication = Publication::factory()->create();

        $this->put("/admin-api/publications/{$publication->id}", [
            'title' => 'Magazine', 'volume' => 1, 'issue' => 1, 'published_on' => '2026-10-01',
            'pdf_file' => UploadedFile::fake()->create('virus.exe', 10),
        ], ['Accept' => 'application/json'])->assertUnprocessable()->assertJsonValidationErrors('pdf_file');
    }
}
