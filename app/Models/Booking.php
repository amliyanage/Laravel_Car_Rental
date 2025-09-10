<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Str;

class Booking extends Model
{
    protected $fillable = [
        'customer_id',
        'booking_number',
        'pickup_date',
        'return_date',
        'pickup_time',
        'return_time',
        'pickup_location',
        'return_location',
        'total_amount',
        'deposit_amount',
        'discount_amount',
        'status',
        'payment_status',
        'notes',
        'terms_conditions',
    ];

    protected $casts = [
        'pickup_date' => 'date',
        'return_date' => 'date',
        'pickup_time' => 'datetime:H:i',
        'return_time' => 'datetime:H:i',
        'total_amount' => 'decimal:2',
        'deposit_amount' => 'decimal:2',
        'discount_amount' => 'decimal:2',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($booking) {
            if (empty($booking->booking_number)) {
                $booking->booking_number = 'BK-' . strtoupper(Str::random(8));
            }
        });
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function vehicles(): BelongsToMany
    {
        return $this->belongsToMany(Vehicle::class, 'booking_vehicles')
            ->withPivot(['daily_rate', 'rental_days', 'subtotal', 'notes'])
            ->withTimestamps();
    }

    // Calculate rental days
    public function getRentalDaysAttribute()
    {
        return $this->pickup_date->diffInDays($this->return_date) ?: 1;
    }

    // Get formatted booking reference
    public function getFormattedBookingNumberAttribute()
    {
        return $this->booking_number;
    }
}
