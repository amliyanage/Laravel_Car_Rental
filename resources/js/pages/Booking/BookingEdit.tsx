import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeftIcon } from 'lucide-react';
import { FormEventHandler } from 'react';

interface Vehicle {
    id: number;
    brand: string;
    model: string;
    year: number;
    license_plate: string;
    pivot: {
        daily_rate: number;
        rental_days: number;
        subtotal: number;
    };
}

interface Customer {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
}

interface Booking {
    id: number;
    booking_number: string;
    customer_id: number;
    customer: Customer;
    vehicles: Vehicle[];
    pickup_date: string;
    return_date: string;
    pickup_time: string;
    return_time: string;
    pickup_location?: string;
    return_location?: string;
    total_amount: number;
    deposit_amount: number;
    discount_amount: number;
    status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
    payment_status: 'pending' | 'partial' | 'paid' | 'refunded';
    notes?: string;
}

interface Props {
    booking: Booking;
    customers: Customer[];
}

export default function BookingEdit({ booking, customers }: Props) {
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
            title: booking.booking_number,
            href: `/bookings/${booking.id}`,
        },
        {
            title: 'Edit',
            href: `/bookings/${booking.id}/edit`,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        customer_id: booking.customer_id.toString(),
        pickup_date: booking.pickup_date,
        return_date: booking.return_date,
        pickup_time: booking.pickup_time.substring(0, 5), // Format time for input
        return_time: booking.return_time.substring(0, 5),
        pickup_location: booking.pickup_location || '',
        return_location: booking.return_location || '',
        total_amount: booking.total_amount,
        deposit_amount: booking.deposit_amount,
        discount_amount: booking.discount_amount,
        status: booking.status,
        payment_status: booking.payment_status,
        notes: booking.notes || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/bookings/${booking.id}`);
    };

    const calculateRentalDays = () => {
        if (data.pickup_date && data.return_date) {
            const pickup = new Date(data.pickup_date);
            const returnDate = new Date(data.return_date);
            const diffTime = Math.abs(returnDate.getTime() - pickup.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays || 1;
        }
        return 1;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Booking ${booking.booking_number}`} />

            <div className="space-y-6 p-10">
                <div className="flex items-center gap-4">
                    <Link href={`/bookings/${booking.id}`}>
                        <Button variant="outline" size="sm">
                            <ArrowLeftIcon className="mr-2 h-4 w-4" />
                            Back
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold">Edit Booking</h1>
                        <p className="text-muted-foreground">Update {booking.booking_number} details</p>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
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

                        {/* Status & Financial */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Status & Financial</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="status">Booking Status *</Label>
                                        <Select
                                            value={data.status}
                                            onValueChange={(value) =>
                                                setData('status', value as 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled')
                                            }
                                        >
                                            <SelectTrigger className={errors.status ? 'border-red-500' : ''}>
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="confirmed">Confirmed</SelectItem>
                                                <SelectItem value="active">Active</SelectItem>
                                                <SelectItem value="completed">Completed</SelectItem>
                                                <SelectItem value="cancelled">Cancelled</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="payment_status">Payment Status *</Label>
                                        <Select
                                            value={data.payment_status}
                                            onValueChange={(value) => setData('payment_status', value as 'pending' | 'partial' | 'paid' | 'refunded')}
                                        >
                                            <SelectTrigger className={errors.payment_status ? 'border-red-500' : ''}>
                                                <SelectValue placeholder="Select payment status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="partial">Partial</SelectItem>
                                                <SelectItem value="paid">Paid</SelectItem>
                                                <SelectItem value="refunded">Refunded</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.payment_status && <p className="text-sm text-red-500">{errors.payment_status}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="total_amount">Total Amount ($)</Label>
                                    <Input
                                        id="total_amount"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.total_amount}
                                        onChange={(e) => setData('total_amount', parseFloat(e.target.value) || 0)}
                                        className={errors.total_amount ? 'border-red-500' : ''}
                                    />
                                    {errors.total_amount && <p className="text-sm text-red-500">{errors.total_amount}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="deposit_amount">Deposit Amount ($)</Label>
                                        <Input
                                            id="deposit_amount"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.deposit_amount}
                                            onChange={(e) => setData('deposit_amount', parseFloat(e.target.value) || 0)}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="discount_amount">Discount Amount ($)</Label>
                                        <Input
                                            id="discount_amount"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.discount_amount}
                                            onChange={(e) => setData('discount_amount', parseFloat(e.target.value) || 0)}
                                        />
                                    </div>
                                </div>

                                <div className="rounded-lg bg-gray-50 p-4">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Rental Duration:</span>
                                        <span>{calculateRentalDays()} day(s)</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Current Vehicles */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Current Vehicles ({booking.vehicles.length})</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Note: Vehicle changes require creating a new booking. You can only modify dates, locations, and status here.
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {booking.vehicles.map((vehicle) => (
                                    <div key={vehicle.id} className="flex items-center justify-between rounded-lg border bg-gray-50 p-3">
                                        <div className="flex items-center gap-3">
                                            <div className="rounded bg-white px-3 py-1 font-mono font-bold">{vehicle.license_plate}</div>
                                            <div>
                                                <div className="font-medium">
                                                    {vehicle.brand} {vehicle.model} ({vehicle.year})
                                                </div>
                                                <div className="text-sm text-muted-foreground">
                                                    ${vehicle.pivot.daily_rate}/day × {vehicle.pivot.rental_days} days = ${vehicle.pivot.subtotal}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit Buttons */}
                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing} className="min-w-32">
                            {processing ? 'Updating...' : 'Update Booking'}
                        </Button>
                        <Link href={`/bookings/${booking.id}`}>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
