<?php

namespace Tests\Feature;

use App\Models\AppointmentRequest;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppointmentRequestApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_patient_can_submit_an_appointment_request(): void
    {
        $this->postJson('/api/appointment-requests', [
            'name' => 'Amina Juma',
            'phone' => '+255 712 345 678',
            'email' => 'amina@example.com',
            'notes' => 'Prefer a Saturday morning.',
        ])->assertCreated()->assertJsonStructure(['message', 'data' => ['id']]);

        $this->assertDatabaseHas('appointment_requests', [
            'name' => 'Amina Juma',
            'email' => 'amina@example.com',
            'status' => 'new',
        ]);
    }

    public function test_notes_are_optional(): void
    {
        $this->postJson('/api/appointment-requests', [
            'name' => 'Amina Juma',
            'phone' => '0712345678',
            'email' => 'amina@example.com',
        ])->assertCreated();
    }

    public function test_required_fields_are_validated(): void
    {
        $this->postJson('/api/appointment-requests', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'phone', 'email'])
            ->assertJsonPath('errors.name.0', 'Please enter your full name.');

        $this->assertSame(0, AppointmentRequest::query()->count());
    }

    public function test_invalid_email_and_phone_are_rejected(): void
    {
        $this->postJson('/api/appointment-requests', [
            'name' => 'Amina',
            'phone' => 'call me maybe',
            'email' => 'not-an-email',
        ])->assertUnprocessable()->assertJsonValidationErrors(['phone', 'email']);
    }

    public function test_overlong_notes_are_rejected(): void
    {
        $this->postJson('/api/appointment-requests', [
            'name' => 'Amina',
            'phone' => '0712345678',
            'email' => 'amina@example.com',
            'notes' => str_repeat('a', 2001),
        ])->assertUnprocessable()->assertJsonValidationErrors(['notes']);
    }

    public function test_submissions_are_rate_limited(): void
    {
        $payload = ['name' => 'Amina', 'phone' => '0712345678', 'email' => 'amina@example.com'];

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/appointment-requests', $payload)->assertCreated();
        }

        $this->postJson('/api/appointment-requests', $payload)->assertTooManyRequests();
    }
}
