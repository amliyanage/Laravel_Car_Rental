import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeftIcon, CalendarIcon, CarIcon, ClockIcon, MapPinIcon, PencilIcon, UserIcon } from 'lucide-react';

interface Vehicle {
    id: number;
    brand: string;
    model: string;
    year: number;
    license_plate: string;
    color: string;
    daily_rate: number;
    pivot: {
        daily_rate: number;
        rental_days: number;
        subtotal: number;
        notes?: string;
    };
}

interface Customer {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    license_number: string;
}

interface Booking {
    id: number;
    booking_number: string;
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
    created_at: string;
    updated_at: string;
}

interface Props {
    booking: Booking;
}

export default function BookingShow({ booking }: Props) {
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
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'confirmed':
                return 'bg-blue-100 text-blue-800';
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'completed':
                return 'bg-purple-100 text-purple-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getPaymentStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-orange-100 text-orange-800';
            case 'partial':
                return 'bg-yellow-100 text-yellow-800';
            case 'paid':
                return 'bg-green-100 text-green-800';
            case 'refunded':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString();
    };

    const formatTime = (timeString: string) => {
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString();
    };

    const calculateRentalDays = () => {
        const pickup = new Date(booking.pickup_date);
        const returnDate = new Date(booking.return_date);
        const diffTime = Math.abs(returnDate.getTime() - pickup.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays || 1;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Booking ${booking.booking_number}`} />

            <div className="space-y-6 p-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/bookings">
                            <Button variant="outline" size="sm">
                                <ArrowLeftIcon className="mr-2 h-4 w-4" />
                                Back
                            </Button>
                        </Link>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold">{booking.booking_number}</h1>
                                <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                                <Badge className={getPaymentStatusColor(booking.payment_status)}>{booking.payment_status}</Badge>
                            </div>
                            <p className="text-muted-foreground">Booking Details</p>
                        </div>
                    </div>
                    <Link href={`/bookings/${booking.id}/edit`}>
                        <Button>
                            <PencilIcon className="mr-2 h-4 w-4" />
                            Edit Booking
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Customer Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserIcon className="h-5 w-5 text-blue-600" />
                                Customer Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Name</p>
                                <p className="text-lg font-semibold">
                                    {booking.customer.first_name} {booking.customer.last_name}
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                                    <p className="text-sm">{booking.customer.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Phone</p>
                                    <p className="text-sm">{booking.customer.phone || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">License Number</p>
                                    <p className="font-mono text-sm">{booking.customer.license_number}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Booking Timeline */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarIcon className="h-5 w-5 text-green-600" />
                                Rental Period
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Pickup Date</p>
                                    <p className="text-sm font-semibold">{formatDate(booking.pickup_date)}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Return Date</p>
                                    <p className="text-sm font-semibold">{formatDate(booking.return_date)}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Pickup Time</p>
                                    <p className="text-sm">{formatTime(booking.pickup_time)}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Return Time</p>
                                    <p className="text-sm">{formatTime(booking.return_time)}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Total Duration</p>
                                <p className="text-lg font-bold text-blue-600">{calculateRentalDays()} day(s)</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPinIcon className="h-5 w-5 text-purple-600" />
                                Locations
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Pickup Location</p>
                                <p className="text-sm">{booking.pickup_location || 'Not specified'}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Return Location</p>
                                <p className="text-sm">{booking.return_location || 'Not specified'}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* System Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ClockIcon className="h-5 w-5 text-gray-600" />
                                System Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Booking ID</p>
                                <p className="font-mono text-sm">#{booking.id}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Created</p>
                                <p className="text-sm">{formatDateTime(booking.created_at)}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                                <p className="text-sm">{formatDateTime(booking.updated_at)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Vehicle Details */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CarIcon className="h-5 w-5 text-indigo-600" />
                            Vehicle Details ({booking.vehicles.length} vehicle{booking.vehicles.length !== 1 ? 's' : ''})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {booking.vehicles.map((vehicle) => (
                                <div key={vehicle.id} className="rounded-lg border p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <span className="rounded bg-gray-100 px-3 py-1 font-mono text-lg font-bold">
                                                    {vehicle.license_plate}
                                                </span>
                                                <div>
                                                    <p className="font-semibold">
                                                        {vehicle.brand} {vehicle.model} ({vehicle.year})
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">Color: {vehicle.color}</p>
                                                </div>
                                            </div>
                                            {vehicle.pivot.notes && (
                                                <div>
                                                    <p className="text-sm font-medium text-muted-foreground">Notes:</p>
                                                    <p className="text-sm">{vehicle.pivot.notes}</p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="space-y-1 text-right">
                                            <p className="text-sm text-muted-foreground">Daily Rate</p>
                                            <p className="font-bold text-green-600">${Number(vehicle.pivot?.daily_rate || 0).toFixed(2)}/day</p>
                                            <p className="text-sm text-muted-foreground">× {Number(vehicle.pivot?.rental_days || 0)} days</p>
                                            <p className="text-lg font-bold text-green-600">${Number(vehicle.pivot?.subtotal || 0).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Financial Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle>Financial Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">
                                    $
                                    {(
                                        booking.vehicles?.reduce((sum, v) => {
                                            const subtotal = Number(v.pivot?.subtotal) || 0;
                                            return sum + subtotal;
                                        }, 0) || 0
                                    ).toFixed(2)}
                                </span>
                            </div>
                            {Number(booking.discount_amount) > 0 && (
                                <div className="flex items-center justify-between text-red-600">
                                    <span>Discount</span>
                                    <span>-${Number(booking.discount_amount).toFixed(2)}</span>
                                </div>
                            )}
                            <div className="border-t pt-3">
                                <div className="flex items-center justify-between text-lg font-bold">
                                    <span>Total Amount</span>
                                    <span className="text-green-600">${Number(booking.total_amount).toFixed(2)}</span>
                                </div>
                            </div>
                            {Number(booking.deposit_amount) > 0 && (
                                <div className="flex items-center justify-between text-blue-600">
                                    <span>Deposit</span>
                                    <span>${Number(booking.deposit_amount).toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Notes */}
                {booking.notes && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">{booking.notes}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
