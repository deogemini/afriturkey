<?php

namespace App\Models;

use Database\Factories\AppointmentRequestFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'phone', 'email', 'notes', 'status', 'admin_notes', 'contacted_at', 'ip_address', 'user_agent'])]
class AppointmentRequest extends Model
{
    /** @use HasFactory<AppointmentRequestFactory> */
    use HasFactory;

    /**
     * Workflow states a request moves through at reception.
     *
     * @var list<string>
     */
    public const STATUSES = ['new', 'contacted', 'booked', 'closed'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'contacted_at' => 'datetime',
        ];
    }
}
