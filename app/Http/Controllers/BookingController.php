<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Customer;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $bookings = Booking::with(['customer', 'vehicles'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Booking/BookingManage', [
            'bookings' => $bookings,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $availableVehicles = Vehicle::available()->get();
        $customers = Customer::where('status', 'active')->get();

        return Inertia::render('Booking/BookingCreate', [
            'availableVehicles' => $availableVehicles,
            'customers' => $customers,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'pickup_date' => 'required|date|after_or_equal:today',
            'return_date' => 'required|date|after:pickup_date',
            'pickup_time' => 'required',
            'return_time' => 'required',
            'pickup_location' => 'nullable|string',
            'return_location' => 'nullable|string',
            'vehicles' => 'required|array|min:1',
            'vehicles.*.id' => 'required|exists:vehicles,id',
            'vehicles.*.daily_rate' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        // Calculate rental days
        $pickupDate = Carbon::parse($validated['pickup_date']);
        $returnDate = Carbon::parse($validated['return_date']);
        $rentalDays = $pickupDate->diffInDays($returnDate) ?: 1;

        // Create booking
        $booking = Booking::create([
            'customer_id' => $validated['customer_id'],
            'pickup_date' => $validated['pickup_date'],
            'return_date' => $validated['return_date'],
            'pickup_time' => $validated['pickup_time'],
            'return_time' => $validated['return_time'],
            'pickup_location' => $validated['pickup_location'],
            'return_location' => $validated['return_location'],
            'notes' => $validated['notes'],
        ]);

        // Add vehicles to booking
        $totalAmount = 0;
        foreach ($validated['vehicles'] as $vehicleData) {
            $subtotal = $vehicleData['daily_rate'] * $rentalDays;
            $totalAmount += $subtotal;

            $booking->vehicles()->attach($vehicleData['id'], [
                'daily_rate' => $vehicleData['daily_rate'],
                'rental_days' => $rentalDays,
                'subtotal' => $subtotal,
            ]);

            // Update vehicle status
            Vehicle::find($vehicleData['id'])->update(['status' => 'rented']);
        }

        // Update total amount
        $booking->update(['total_amount' => $totalAmount]);

        return redirect()->route('bookings.index')
            ->with('success', 'Booking created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Booking $booking)
    {
        $booking->load(['customer', 'vehicles']);

        return Inertia::render('Booking/BookingShow', [
            'booking' => $booking,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        $booking->load(['customer', 'vehicles']);
        $availableVehicles = Vehicle::available()->get();
        $customers = Customer::where('status', 'active')->get();

        return Inertia::render('Booking/BookingEdit', [
            'booking' => $booking,
            'availableVehicles' => $availableVehicles,
            'customers' => $customers,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Booking $booking)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'pickup_date' => 'required|date',
            'return_date' => 'required|date|after:pickup_date',
            'pickup_time' => 'required',
            'return_time' => 'required',
            'pickup_location' => 'nullable|string',
            'return_location' => 'nullable|string',
            'status' => 'required|in:pending,confirmed,active,completed,cancelled',
            'payment_status' => 'required|in:pending,partial,paid,refunded',
            'notes' => 'nullable|string',
        ]);

        $booking->update($validated);

        return redirect()->route('bookings.index')
            ->with('success', 'Booking updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Booking $booking)
    {
        // Set vehicles back to available
        foreach ($booking->vehicles as $vehicle) {
            $vehicle->update(['status' => 'available']);
        }

        $booking->delete();

        return redirect()->route('bookings.index')
            ->with('success', 'Booking cancelled successfully.');
    }

    /**
     * Get vehicle details for AJAX requests
     */
    public function getVehicleDetails($id)
    {
        $vehicle = Vehicle::findOrFail($id);
        return response()->json($vehicle);
    }
}
