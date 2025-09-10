import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { CalendarIcon, CarIcon, EyeIcon, PencilIcon, PlusIcon, TrashIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';

interface Vehicle {
    id: number;
    brand: string;
    model: string;
    year: number;
    license_plate: string;
    daily_rate: number;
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
    phone?: string;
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
    total_amount: number;
    status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
    payment_status: 'pending' | 'partial' | 'paid' | 'refunded';
    created_at: string;
}

interface Props {
    bookings: {
        data: Booking[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
    };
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
];

export default function BookingManage({ bookings }: Props) {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [bookingToDelete, setBookingToDelete] = useState<Booking | null>(null);

    const handleDeleteClick = (booking: Booking) => {
        setBookingToDelete(booking);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (bookingToDelete) {
            router.delete(`/bookings/${bookingToDelete.id}`, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                    setBookingToDelete(null);
                },
            });
        }
    };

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

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Booking Management" />

            <div className="space-y-6 p-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Booking Management</h1>
                        <p className="text-muted-foreground">Manage your car rental bookings</p>
                    </div>
                    <Link href="/bookings/create">
                        <Button>
                            <PlusIcon className="mr-2 h-4 w-4" />
                            New Booking
                        </Button>
                    </Link>
                </div>

                {bookings.data.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <p className="mb-4 text-muted-foreground">No bookings found.</p>
                            <Link href="/bookings/create">
                                <Button>
                                    <PlusIcon className="mr-2 h-4 w-4" />
                                    Create your first booking
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {bookings.data.map((booking) => (
                            <Card key={booking.id}>
                                <CardContent className="p-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 space-y-3">
                                            <div className="flex items-center gap-4">
                                                <h3 className="text-lg font-semibold">{booking.booking_number}</h3>
                                                <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                                                <Badge className={getPaymentStatusColor(booking.payment_status)}>{booking.payment_status}</Badge>
                                            </div>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <UserIcon className="h-4 w-4 text-blue-600" />
                                                    <span>
                                                        {booking.customer.first_name} {booking.customer.last_name}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm">
                                                    <CalendarIcon className="h-4 w-4 text-green-600" />
                                                    <span>
                                                        {formatDate(booking.pickup_date)} at {formatTime(booking.pickup_time)}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm">
                                                    <CalendarIcon className="h-4 w-4 text-red-600" />
                                                    <span>
                                                        {formatDate(booking.return_date)} at {formatTime(booking.return_time)}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <CarIcon className="h-4 w-4 text-purple-600" />
                                                    <span className="font-medium">{booking.vehicles.length} Vehicle(s):</span>
                                                </div>
                                                <div className="ml-6 space-y-1">
                                                    {booking.vehicles.map((vehicle) => (
                                                        <div key={vehicle.id} className="text-sm text-muted-foreground">
                                                            <span className="rounded bg-gray-100 px-2 py-1 font-mono">{vehicle.license_plate}</span>
                                                            {' - '}
                                                            {vehicle.brand} {vehicle.model} ({vehicle.year}){' - '}
                                                            <span className="font-medium">
                                                                ${vehicle.pivot.daily_rate}/day × {vehicle.pivot.rental_days} days = $
                                                                {vehicle.pivot.subtotal}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="text-lg font-bold text-green-600">Total: ${booking.total_amount}</div>
                                        </div>

                                        <div className="ml-4 flex gap-2">
                                            <Link href={`/bookings/${booking.id}`}>
                                                <Button variant="outline" size="sm">
                                                    <EyeIcon className="h-4 w-4" />
                                                </Button>
                                            </Link>
                                            <Link href={`/bookings/${booking.id}/edit`}>
                                                <Button variant="outline" size="sm">
                                                    <PencilIcon className="h-4 w-4" />
                                                </Button>
                                            </Link>
                                            <Button variant="outline" size="sm" onClick={() => handleDeleteClick(booking)}>
                                                <TrashIcon className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {bookings.last_page > 1 && (
                    <div className="flex justify-center gap-2">
                        {bookings.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`rounded-md px-3 py-2 text-sm ${
                                    link.active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                } ${!link.url ? 'cursor-not-allowed opacity-50' : ''}`}
                                preserveScroll
                            >
                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                            </Link>
                        ))}
                    </div>
                )}

                {/* Delete Confirmation Dialog */}
                <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Cancel Booking?</DialogTitle>
                            <DialogDescription>
                                This action will cancel the booking
                                {bookingToDelete && ` ${bookingToDelete.booking_number}`}
                                and set all vehicles back to available status. This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                                Keep Booking
                            </Button>
                            <Button variant="destructive" onClick={handleConfirmDelete}>
                                Cancel Booking
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
