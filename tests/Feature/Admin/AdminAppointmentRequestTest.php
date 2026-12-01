<?php

namespace Tests\Feature\Admin;

use App\Models\AppointmentRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAppointmentRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_requests_are_listed_newest_first_and_filterable(): void
    {
        AppointmentRequest::factory()->create(['name' => 'Older', 'status' => 'booked', 'created_at' => now()->subDay()]);
        AppointmentRequest::factory()->create(['name' => 'Newer', 'status' => 'new']);

        $this->getJson('/admin-api/appointment-requests')
            ->assertOk()
            ->assertJsonPath('total', 2)
            ->assertJsonPath('data.0.name', 'Newer');

        $this->getJson('/admin-api/appointment-requests?status=booked')
            ->assertOk()
            ->assertJsonPath('total', 1)
            ->assertJsonPath('data.0.name', 'Older');
    }

    public function test_requests_can_be_searched(): void
    {
        AppointmentRequest::factory()->create(['name' => 'Amina Juma', 'email' => 'amina@example.com']);
        AppointmentRequest::factory()->create(['name' => 'Baraka', 'email' => 'baraka@example.com']);

        $this->getJson('/admin-api/appointment-requests?search=amina')->assertOk()->assertJsonPath('total', 1);
    }

    public function test_invalid_status_filter_is_rejected(): void
    {
        $this->getJson('/admin-api/appointment-requests?status=bogus')->assertUnprocessable();
    }

    public function test_status_and_notes_can_be_updated_and_first_contact_is_recorded(): void
    {
        $request = AppointmentRequest::factory()->create(['status' => 'new']);

        $this->putJson("/admin-api/appointment-requests/{$request->id}", ['status' => 'contacted', 'admin_notes' => 'Called, booking Friday.'])
            ->assertOk()
            ->assertJsonPath('data.status', 'contacted');

        $request->refresh();
        $this->assertSame('Called, booking Friday.', $request->admin_notes);
        $this->assertNotNull($request->contacted_at);

        $firstContact = $request->contacted_at;
        $this->travel(1)->hours();
        $this->putJson("/admin-api/appointment-requests/{$request->id}", ['status' => 'booked'])->assertOk();
        $this->assertEquals($firstContact, $request->fresh()->contacted_at);
    }

    public function test_status_must_be_valid(): void
    {
        $request = AppointmentRequest::factory()->create();

        $this->putJson("/admin-api/appointment-requests/{$request->id}", ['status' => 'lost'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('status');
    }

    public function test_a_request_can_be_deleted(): void
    {
        $request = AppointmentRequest::factory()->create();

        $this->deleteJson("/admin-api/appointment-requests/{$request->id}")->assertOk();
        $this->assertModelMissing($request);
    }

    public function test_dashboard_counts_requests_by_status(): void
    {
        AppointmentRequest::factory()->count(2)->create(['status' => 'new']);
        AppointmentRequest::factory()->create(['status' => 'booked']);

        $this->getJson('/admin-api/dashboard')
            ->assertOk()
            ->assertJsonPath('data.appointments.new', 2)
            ->assertJsonPath('data.appointments.booked', 1)
            ->assertJsonPath('data.appointments.closed', 0)
            ->assertJsonCount(3, 'data.recent');
    }
}
