import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeftIcon, CarIcon, PlusIcon, XIcon } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface Vehicle {
    id: number;
    brand: string;
    model: string;
    year: number;
    license_plate: string;
    color: string;
    seats: number;
    transmission: string;
    fuel_type: string;
    daily_rate: number;
    category: string;
    status: string;
    description?: string;
    features?: string;
}

interface Customer {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
}

interface Props {
    availableVehicles: Vehicle[];
    customers: Customer[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Booking Management',
        href: '/bookings',
    },
    {
        title: 'New Booking',
        href: '/bookings/create',
    },
];

export default function BookingCreate({ availableVehicles, customers }: Props) {
    const [selectedVehicles, setSelectedVehicles] = useState<(Vehicle & { dailyRate: number })[]>([]);
    const [showVehicleDetails, setShowVehicleDetails] = useState(false);
    const [selectedVehicleDetails, setSelectedVehicleDetails] = useState<Vehicle | null>(null);

    const { data, setData, processing, errors } = useForm({
        customer_id: '',
        pickup_date: '',
        return_date: '',
        pickup_time: '09:00',
        return_time: '18:00',
        pickup_location: '',
        return_location: '',
        vehicles: [] as { id: number; daily_rate: number }[],
        notes: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        // Prepare vehicles data from selectedVehicles
        const vehiclesData = selectedVehicles.map((vehicle) => ({
            id: vehicle.id,
            daily_rate: vehicle.dailyRate,
        }));

        // Create submission data with vehicles
        const submissionData = {
            ...data,
            vehicles: vehiclesData,
        };

        // Submit using router.post with all data
        router.post('/bookings', submissionData, {
            onSuccess: () => {
                // Handle success
            },
            onError: (errors) => {
                console.error('Booking creation failed:', errors);
            },
        });
    };

    const handleVehiclePlateClick = (vehicle: Vehicle) => {
        setSelectedVehicleDetails(vehicle);
        setShowVehicleDetails(true);
    };

    const addVehicleToBooking = (vehicle: Vehicle) => {
        if (!selectedVehicles.find((v) => v.id === vehicle.id)) {
            setSelectedVehicles([...selectedVehicles, { ...vehicle, dailyRate: vehicle.daily_rate }]);
        }
        setShowVehicleDetails(false);
    };

    const removeVehicleFromBooking = (vehicleId: number) => {
        setSelectedVehicles(selectedVehicles.filter((v) => v.id !== vehicleId));
    };

    const updateVehicleRate = (vehicleId: number, newRate: number) => {
        setSelectedVehicles(selectedVehicles.map((v) => (v.id === vehicleId ? { ...v, dailyRate: newRate } : v)));
    };

    const calculateTotalDays = () => {
        if (data.pickup_date && data.return_date) {
            const pickup = new Date(data.pickup_date);
            const returnDate = new Date(data.return_date);
            const diffTime = Math.abs(returnDate.getTime() - pickup.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays || 1;
        }
        return 1;
    };

    const calculateTotal = () => {
        const days = calculateTotalDays();
        return selectedVehicles.reduce((total, vehicle) => total + vehicle.dailyRate * days, 0);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="New Booking" />

            <div className="space-y-6 p-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Create New Booking</h1>
                        <p className="text-muted-foreground">Add a new car rental booking</p>
                    </div>

                    <Link href="/bookings">
                        <Button variant="outline" size="sm">
                            <ArrowLeftIcon className="mr-2 h-4 w-4" />
                            Back
                        </Button>
                    </Link>
                </div>

                <form onSubmit={submit} className="space-y-6 p-10">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* Booking Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Booking Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="customer_id">Customer *</Label>
                                    <Select value={data.customer_id} onValueChange={(value) => setData('customer_id', value)}>
                                        <SelectTrigger className={errors.customer_id ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Select customer" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {customers.map((customer) => (
                                                <SelectItem key={customer.id} value={customer.id.toString()}>
                                                    {customer.first_name} {customer.last_name} - {customer.email}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.customer_id && <p className="text-sm text-red-500">{errors.customer_id}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="pickup_date">Pickup Date *</Label>
                                        <Input
                                            id="pickup_date"
                                            type="date"
                                            value={data.pickup_date}
                                            onChange={(e) => setData('pickup_date', e.target.value)}
                                            className={errors.pickup_date ? 'border-red-500' : ''}
                                        />
                                        {errors.pickup_date && <p className="text-sm text-red-500">{errors.pickup_date}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="return_date">Return Date *</Label>
                                        <Input
                                            id="return_date"
                                            type="date"
                                            value={data.return_date}
                                            onChange={(e) => setData('return_date', e.target.value)}
                                            className={errors.return_date ? 'border-red-500' : ''}
                                        />
                                        {errors.return_date && <p className="text-sm text-red-500">{errors.return_date}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="pickup_time">Pickup Time</Label>
                                        <Input
                                            id="pickup_time"
                                            type="time"
                                            value={data.pickup_time}
                                            onChange={(e) => setData('pickup_time', e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="return_time">Return Time</Label>
                                        <Input
                                            id="return_time"
                                            type="time"
                                            value={data.return_time}
                                            onChange={(e) => setData('return_time', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="pickup_location">Pickup Location</Label>
                                        <Input
                                            id="pickup_location"
                                            type="text"
                                            value={data.pickup_location}
                                            onChange={(e) => setData('pickup_location', e.target.value)}
                                            placeholder="e.g., Main Office"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="return_location">Return Location</Label>
                                        <Input
                                            id="return_location"
                                            type="text"
                                            value={data.return_location}
                                            onChange={(e) => setData('return_location', e.target.value)}
                                            placeholder="e.g., Airport Branch"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Input
                                        id="notes"
                                        type="text"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        placeholder="Additional notes for this booking"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Available Vehicles */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Available Vehicles</CardTitle>
                                <p className="text-sm text-muted-foreground">Click on license plate to view details and add to booking</p>
                            </CardHeader>
                            <CardContent>
                                <div className="max-h-80 space-y-3 overflow-y-auto">
                                    {availableVehicles.map((vehicle) => (
                                        <div key={vehicle.id} className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <CarIcon className="h-5 w-5 text-blue-600" />
                                                <div>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleVehiclePlateClick(vehicle)}
                                                        className="font-mono font-bold text-blue-600 hover:text-blue-800 hover:underline"
                                                    >
                                                        {vehicle.license_plate}
                                                    </button>
                                                    <div className="text-sm text-muted-foreground">
                                                        {vehicle.brand} {vehicle.model} ({vehicle.year})
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-green-600">${vehicle.daily_rate}/day</span>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => addVehicleToBooking(vehicle)}
                                                    disabled={selectedVehicles.some((v) => v.id === vehicle.id)}
                                                >
                                                    <PlusIcon className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Selected Vehicles */}
                    {selectedVehicles.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Selected Vehicles ({selectedVehicles.length})</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {selectedVehicles.map((vehicle) => (
                                        <div key={vehicle.id} className="flex items-center justify-between rounded-lg border p-3">
                                            <div className="flex items-center gap-3">
                                                <CarIcon className="h-5 w-5 text-blue-600" />
                                                <div>
                                                    <div className="font-mono font-bold">{vehicle.license_plate}</div>
                                                    <div className="text-sm text-muted-foreground">
                                                        {vehicle.brand} {vehicle.model} ({vehicle.year})
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-2">
                                                    <Label className="text-sm">Rate:</Label>
                                                    <Input
                                                        type="number"
                                                        value={vehicle.dailyRate}
                                                        onChange={(e) => updateVehicleRate(vehicle.id, parseFloat(e.target.value) || 0)}
                                                        className="h-8 w-20"
                                                        step="0.01"
                                                        min="0"
                                                    />
                                                    <span className="text-sm">/day</span>
                                                </div>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => removeVehicleFromBooking(vehicle.id)}
                                                >
                                                    <XIcon className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Total Calculation */}
                                <div className="mt-4 rounded-lg bg-gray-50 p-4">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Rental Duration:</span>
                                        <span>{calculateTotalDays()} day(s)</span>
                                    </div>
                                    <div className="flex items-center justify-between text-lg font-bold text-green-600">
                                        <span>Total Amount:</span>
                                        <span>${calculateTotal().toFixed(2)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Vehicle Selection Error */}
                    {selectedVehicles.length === 0 && (errors.vehicles || errors['vehicles.0']) && (
                        <Card className="border-red-200">
                            <CardContent className="pt-6">
                                <p className="text-sm text-red-500">
                                    {errors.vehicles || errors['vehicles.0'] || 'Please select at least one vehicle for the booking.'}
                                </p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Submit Buttons */}
                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing || selectedVehicles.length === 0} className="min-w-32">
                            {processing ? 'Creating...' : 'Create Booking'}
                        </Button>
                        <Link href="/bookings">
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </Link>
                    </div>
                </form>

                {/* Vehicle Details Modal */}
                <Dialog open={showVehicleDetails} onOpenChange={setShowVehicleDetails}>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Vehicle Details</DialogTitle>
                            <DialogDescription>View detailed information about this vehicle</DialogDescription>
                        </DialogHeader>

                        {selectedVehicleDetails && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="font-medium">License Plate:</span>
                                        <p className="font-mono font-bold">{selectedVehicleDetails.license_plate}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Vehicle:</span>
                                        <p>
                                            {selectedVehicleDetails.brand} {selectedVehicleDetails.model} ({selectedVehicleDetails.year})
                                        </p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Color:</span>
                                        <p>{selectedVehicleDetails.color}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Seats:</span>
                                        <p>{selectedVehicleDetails.seats}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Transmission:</span>
                                        <p>{selectedVehicleDetails.transmission}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Fuel Type:</span>
                                        <p>{selectedVehicleDetails.fuel_type}</p>
                                    </div>
                                </div>

                                <div>
                                    <Badge className="bg-blue-100 text-blue-800">{selectedVehicleDetails.category}</Badge>
                                </div>

                                <div className="text-lg font-bold text-green-600">${selectedVehicleDetails.daily_rate}/day</div>

                                {selectedVehicleDetails.description && (
                                    <div>
                                        <span className="font-medium">Description:</span>
                                        <p className="text-sm text-muted-foreground">{selectedVehicleDetails.description}</p>
                                    </div>
                                )}

                                {selectedVehicleDetails.features && (
                                    <div>
                                        <span className="font-medium">Features:</span>
                                        <p className="text-sm text-muted-foreground">{selectedVehicleDetails.features}</p>
                                    </div>
                                )}

                                <div className="flex gap-2 pt-4">
                                    <Button
                                        onClick={() => addVehicleToBooking(selectedVehicleDetails)}
                                        disabled={selectedVehicles.some((v) => v.id === selectedVehicleDetails.id)}
                                    >
                                        Add to Booking
                                    </Button>
                                    <Button variant="outline" onClick={() => setShowVehicleDetails(false)}>
                                        Close
                                    </Button>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
