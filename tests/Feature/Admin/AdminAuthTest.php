<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_sign_in_and_out(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'correct-horse']);

        $this->postJson('/admin-api/login', ['email' => $admin->email, 'password' => 'correct-horse'])
            ->assertOk()
            ->assertJsonPath('data.email', $admin->email);
        $this->assertAuthenticatedAs($admin);

        $this->getJson('/admin-api/me')->assertOk()->assertJsonPath('data.id', $admin->id);

        $this->postJson('/admin-api/logout')->assertOk();
        $this->assertGuest();
    }

    public function test_wrong_password_is_rejected(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'correct-horse']);

        $this->postJson('/admin-api/login', ['email' => $admin->email, 'password' => 'wrong'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');
        $this->assertGuest();
    }

    public function test_non_admin_users_cannot_sign_in(): void
    {
        $user = User::factory()->create(['password' => 'correct-horse']);

        $this->postJson('/admin-api/login', ['email' => $user->email, 'password' => 'correct-horse'])->assertUnprocessable();
        $this->assertGuest();
    }

    public function test_login_requires_email_and_password(): void
    {
        $this->postJson('/admin-api/login', [])->assertUnprocessable()->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_login_is_rate_limited(): void
    {
        for ($i = 0; $i < 6; $i++) {
            $this->postJson('/admin-api/login', ['email' => 'x@example.com', 'password' => 'nope'])->assertUnprocessable();
        }

        $this->postJson('/admin-api/login', ['email' => 'x@example.com', 'password' => 'nope'])->assertTooManyRequests();
    }

    public function test_me_returns_null_for_guests(): void
    {
        $this->getJson('/admin-api/me')->assertOk()->assertJsonPath('data', null);
    }

    public function test_guests_and_non_admins_cannot_reach_admin_endpoints(): void
    {
        $this->getJson('/admin-api/dashboard')->assertUnauthorized();
        $this->getJson('/admin-api/appointment-requests')->assertUnauthorized();

        $this->actingAs(User::factory()->create());
        $this->getJson('/admin-api/dashboard')->assertForbidden();
        $this->putJson('/admin-api/settings', ['clinic_name' => 'Hacked'])->assertForbidden();
    }

    public function test_admin_panel_route_serves_the_react_app(): void
    {
        $this->get('/admin/login')->assertOk()->assertSee('<div id="app"></div>', false);
    }

    public function test_admin_seeder_creates_an_admin_from_config(): void
    {
        config(['admin.email' => 'owner@example.com', 'admin.password' => 'seeded-secret']);

        $this->seed(AdminUserSeeder::class);

        $this->postJson('/admin-api/login', ['email' => 'owner@example.com', 'password' => 'seeded-secret'])->assertOk();
    }
}
