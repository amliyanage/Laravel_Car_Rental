<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Vehicle extends Model
{
    //
    use HasFactory;

    protected $table = 'vehicles';

    protected $fillable = [
        'brand',
        'model',
        'year',
        'license_plate',
        'vin',
        'color',
        'fuel_type',
        'transmission',
        'seats',
        'engine_capacity',
        'mileage',
        'daily_rate',
        'status',
        'category',
        'insurance_policy',
        'insurance_expiry',
        'registration_expiry',
        'last_service_date',
        'next_service_date',
        'features',
        'description',
        'images',
        'is_active',
        'location',
    ];

    protected $casts = [
        'insurance_expiry'   => 'date',
        'registration_expiry'=> 'date',
        'last_service_date'  => 'date',
        'next_service_date'  => 'date',
        'images'             => 'array',   // JSON → array
        'is_active'          => 'boolean',
        'engine_capacity'    => 'decimal:1',
        'daily_rate'         => 'decimal:2',
    ];

    public function scopeAvailable($query)
    {
        return $query->where('status', 'available')
                    ->where('is_active', true);
    }

    public function bookings()
    {
        return $this->belongsToMany(Booking::class, 'booking_vehicles')
            ->withPivot(['daily_rate', 'rental_days', 'subtotal', 'notes'])
            ->withTimestamps();
    }

    // Get full name (brand + model + year)
    public function getFullNameAttribute()
    {
        return $this->brand . ' ' . $this->model . ' (' . $this->year . ')';
    }

    // Check if vehicle is available for specific dates
    public function isAvailableForDates($pickupDate, $returnDate)
    {
        return !$this->bookings()
            ->where('status', '!=', 'cancelled')
            ->where(function ($query) use ($pickupDate, $returnDate) {
                $query->whereBetween('pickup_date', [$pickupDate, $returnDate])
                      ->orWhereBetween('return_date', [$pickupDate, $returnDate])
                      ->orWhere(function ($q) use ($pickupDate, $returnDate) {
                          $q->where('pickup_date', '<=', $pickupDate)
                            ->where('return_date', '>=', $returnDate);
                      });
            })->exists();
    }
}
