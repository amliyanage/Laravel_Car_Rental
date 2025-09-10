<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class VehicleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $vehicles = Vehicle::orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render(
            'vehicle/VehicleManage',
            [ 'vehicles' => $vehicles ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render(
            'vehicle/VehicleCreate'
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . date('Y'),
            'license_plate' => 'required|string|max:255|unique:vehicles,license_plate',
            'vin' => 'required|string|max:255|unique:vehicles,vin',
            'color' => 'required|string|max:50',

            'fuel_type' => 'required|in:petrol,diesel,hybrid,electric',
            'transmission' => 'required|in:manual,automatic',
            'seats' => 'required|integer|min:1',
            'engine_capacity' => 'required|numeric|min:0',
            'mileage' => 'nullable|integer|min:0',

            'daily_rate' => 'required|numeric|min:0',
            'status' => 'required|in:available,rented,maintenance,out_of_service',
            'category' => 'required|in:economy,compact,midsize,fullsize,luxury,suv,van',

            'insurance_policy' => 'nullable|string|max:255',
            'insurance_expiry' => 'nullable|date',
            'registration_expiry' => 'nullable|date',
            'last_service_date' => 'nullable|date',
            'next_service_date' => 'nullable|date',

            'features' => 'nullable|string',
            'description' => 'nullable|string',
            'images' => 'nullable|array',
            'images.*' => 'string', // or 'file' if you handle uploads
            'is_active' => 'required|boolean',

            'location' => 'nullable|string|max:255',
        ]);

        Vehicle::create($validated);
        return Redirect::route('vehicle.index')
            ->with('success', 'Vehicle created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Vehicle $vehicle)
    {
        return Inertia::render('vehicle/VehicleView', [
            'vehicle' => $vehicle
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Vehicle $vehicle)
    {
        return Inertia::render('vehicle/VehicleEdit', [
            'vehicle' => $vehicle
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Vehicle $vehicle)
    {
        $validated = $request->validate([
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . date('Y'),
            'license_plate' => 'required|string|max:255|unique:vehicles,license_plate,' . $vehicle->id,
            'vin' => 'required|string|max:255|unique:vehicles,vin,' . $vehicle->id,
            'color' => 'required|string|max:50',
            'fuel_type' => 'required|in:petrol,diesel,hybrid,electric',
            'transmission' => 'required|in:manual,automatic',
            'seats' => 'required|integer|min:1',
            'engine_capacity' => 'required|numeric|min:0',
            'mileage' => 'nullable|integer|min:0',
            'daily_rate' => 'required|numeric|min:0',
            'status' => 'required|in:available,rented,maintenance,out_of_service',
            'category' => 'required|in:economy,compact,midsize,fullsize,luxury,suv,van',
            'insurance_policy' => 'nullable|string|max:255',
            'insurance_expiry' => 'nullable|date',
            'registration_expiry' => 'nullable|date',
            'last_service_date' => 'nullable|date',
            'next_service_date' => 'nullable|date',
            'features' => 'nullable|string',
            'description' => 'nullable|string',
            'images' => 'nullable|array',
            'images.*' => 'string',
            'is_active' => 'required|boolean',
            'location' => 'nullable|string|max:255',
        ]);

        $vehicle->update($validated);

        return Redirect::route('vehicle.index')
            ->with('success', 'vehicle update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Vehicle $vehicle)
    {
        $vehicle->delete();

        return Redirect::route('vehicle.index')
            ->with('success', 'Vehicle delete successfully.');
    }
}
