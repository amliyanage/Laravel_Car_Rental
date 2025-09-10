<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\VehicleController;
use App\Http\Controllers\BookingController;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('dashboard');
    }
    return redirect()->route('login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('customers', CustomerController::class);
    Route::resource('vehicle', VehicleController::class);
    Route::resource('bookings', BookingController::class);

    // Additional booking routes
    Route::get('api/vehicles/{id}/details', [BookingController::class, 'getVehicleDetails'])
        ->name('vehicles.details');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
