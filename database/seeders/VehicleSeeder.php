<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Vehicle;

class VehicleSeeder extends Seeder
{
    /**
     * Run the database seeders.
     */
    public function run(): void
    {
        $vehicles = [
            [
                'brand' => 'Toyota',
                'model' => 'Camry',
                'year' => 2023,
                'license_plate' => 'ABC-123',
                'vin' => '1HGBH41JXMN109186',
                'color' => 'White',
                'fuel_type' => 'petrol',
                'transmission' => 'automatic',
                'seats' => 5,
                'engine_capacity' => 2.5,
                'mileage' => 15000,
                'daily_rate' => 45.00,
                'status' => 'available',
                'category' => 'midsize',
                'insurance_policy' => 'POL-001',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-06-30',
                'features' => 'AC, GPS, Bluetooth, Backup Camera',
                'description' => 'Comfortable mid-size sedan perfect for business trips',
                'is_active' => true,
                'location' => 'Main Office'
            ],
            [
                'brand' => 'Honda',
                'model' => 'Civic',
                'year' => 2022,
                'license_plate' => 'XYZ-456',
                'vin' => '2HGFC2F59NH123456',
                'color' => 'Blue',
                'fuel_type' => 'petrol',
                'transmission' => 'manual',
                'seats' => 5,
                'engine_capacity' => 1.5,
                'mileage' => 22000,
                'daily_rate' => 35.00,
                'status' => 'available',
                'category' => 'compact',
                'insurance_policy' => 'POL-002',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-08-15',
                'features' => 'AC, Bluetooth, USB Ports',
                'description' => 'Fuel-efficient compact car ideal for city driving',
                'is_active' => true,
                'location' => 'Main Office'
            ],
            [
                'brand' => 'BMW',
                'model' => 'X5',
                'year' => 2024,
                'license_plate' => 'LUX-789',
                'vin' => '5UXCR6C05L9A12345',
                'color' => 'Black',
                'fuel_type' => 'petrol',
                'transmission' => 'automatic',
                'seats' => 7,
                'engine_capacity' => 3.0,
                'mileage' => 8000,
                'daily_rate' => 120.00,
                'status' => 'available',
                'category' => 'luxury',
                'insurance_policy' => 'POL-003',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-10-20',
                'features' => 'Premium Sound, Navigation, Heated Seats, Panoramic Roof',
                'description' => 'Luxury SUV with premium features and spacious interior',
                'is_active' => true,
                'location' => 'Airport Branch'
            ],
            [
                'brand' => 'Ford',
                'model' => 'Transit',
                'year' => 2021,
                'license_plate' => 'VAN-101',
                'vin' => '1FTBW2CM5MKA12345',
                'color' => 'White',
                'fuel_type' => 'diesel',
                'transmission' => 'manual',
                'seats' => 12,
                'engine_capacity' => 2.2,
                'mileage' => 45000,
                'daily_rate' => 80.00,
                'status' => 'available',
                'category' => 'van',
                'insurance_policy' => 'POL-004',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-09-10',
                'features' => 'AC, Large Cargo Space, Power Steering',
                'description' => 'Spacious van perfect for group transportation',
                'is_active' => true,
                'location' => 'Main Office'
            ],
            [
                'brand' => 'Tesla',
                'model' => 'Model 3',
                'year' => 2023,
                'license_plate' => 'EV-2023',
                'vin' => '5YJ3E1EA9KF123456',
                'color' => 'Red',
                'fuel_type' => 'electric',
                'transmission' => 'automatic',
                'seats' => 5,
                'engine_capacity' => 0.0,
                'mileage' => 12000,
                'daily_rate' => 90.00,
                'status' => 'available',
                'category' => 'luxury',
                'insurance_policy' => 'POL-005',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-11-15',
                'features' => 'Autopilot, Supercharging, Premium Audio, Glass Roof',
                'description' => 'Electric luxury sedan with cutting-edge technology',
                'is_active' => true,
                'location' => 'Airport Branch'
            ],
            [
                'brand' => 'Nissan',
                'model' => 'Altima',
                'year' => 2022,
                'license_plate' => 'ECO-456',
                'vin' => '1N4BL4BV4NC123456',
                'color' => 'Silver',
                'fuel_type' => 'petrol',
                'transmission' => 'automatic',
                'seats' => 5,
                'engine_capacity' => 2.5,
                'mileage' => 18000,
                'daily_rate' => 40.00,
                'status' => 'available',
                'category' => 'economy',
                'insurance_policy' => 'POL-006',
                'insurance_expiry' => '2025-12-31',
                'registration_expiry' => '2025-07-22',
                'features' => 'AC, Bluetooth, Safety Features',
                'description' => 'Reliable economy car with good fuel efficiency',
                'is_active' => true,
                'location' => 'Main Office'
            ]
        ];

        foreach ($vehicles as $vehicle) {
            Vehicle::create($vehicle);
        }
    }
}
