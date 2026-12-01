<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AdminUserSeeder extends Seeder
{
    /**
     * Create (or refresh) the initial admin panel account from config/admin.php (ADMIN_* in .env).
     */
    public function run(): void
    {
        $password = config('admin.password');

        if (blank($password)) {
            $password = Str::password(16, symbols: false);
            $this->command?->warn("ADMIN_PASSWORD is not set; generated admin password: {$password}");
        }

        User::query()->updateOrCreate(
            ['email' => config('admin.email')],
            [
                'name' => config('admin.name'),
                'password' => $password,
                'is_admin' => true,
                'email_verified_at' => now(),
            ],
        );
    }
}
