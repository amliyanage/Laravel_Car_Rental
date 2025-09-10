import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, router } from '@inertiajs/react';
import { CarTaxiFront, EyeIcon, PencilIcon, PlusIcon, TrashIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';

export interface Vehicle {
    id?: number;
    brand: string;
    model: string;
    year: number;
    license_plate: string;
    vin: string;
    color: string;

    fuel_type: 'petrol' | 'diesel' | 'hybrid' | 'electric';
    transmission: 'manual' | 'automatic';
    seats: number;
    engine_capacity: number;
    mileage: number;

    daily_rate: number;
    status: 'available' | 'rented' | 'maintenance' | 'out_of_service';
    category: 'economy' | 'compact' | 'midsize' | 'fullsize' | 'luxury' | 'suv' | 'van';

    insurance_policy?: string | null;
    insurance_expiry?: string | null;
    registration_expiry?: string | null;
    last_service_date?: string | null;
    next_service_date?: string | null;

    features?: string | null;
    description?: string | null;
    images?: string[] | null;
    is_active: boolean;

    location?: string | null;

    created_at?: string;
    updated_at?: string;
}

interface Props {
    vehicles: {
        data: Vehicle[];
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
        title: 'Vehicle Management',
        href: '/vehicle',
    }
];

const VehicleManage = ({ vehicles } : Props) => {

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);

    const handleDeleteClick = (vehicle: Vehicle) => {
        setVehicleToDelete(vehicle);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (vehicleToDelete) {
            router.delete(`/vehicle/${vehicleToDelete.id}`, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                    setVehicleToDelete(null);
                },
            });
        }
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'available':
                return 'text-emerald-700 bg-emerald-50 border-emerald-200';
            case 'rented':
                return 'text-amber-700 bg-amber-50 border-amber-200';
            case 'maintenance':
                return 'text-red-700 bg-red-50 border-red-200';
            case 'out_of_service':
                return 'text-orange-700 bg-orange-50 border-orange-200';
            default:
                return 'text-gray-700 bg-gray-50 border-gray-200';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Vehicle" />
            <div className="min-h-screen bg-white-to-br from-slate-50 to-blue-50/30 p-4 md:p-6 lg:p-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-100 p-2">
                                <CarTaxiFront className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
                                <p className="mt-1 text-gray-600">Manage your car their information</p>
                            </div>
                        </div>
                    </div>
                    <Link href="/vehicle/create">
                        <Button size="lg" className="bg-black shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl">
                            <PlusIcon className="mr-2 h-5 w-5" />
                            Add New Vehicle
                        </Button>
                    </Link>
                </div>

                <Card className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-none">
                    <CardContent className="p-0">
                        {
                            vehicles.data.length === 0 ? (
                                <div className="py-12 text-center">
                                    <CarTaxiFront className="mx-auto mb-4 h-16 w-16 text-gray-300" />
                                    <h3 className="mb-2 text-lg font-medium text-gray-900">No Vehicle found</h3>
                                    <p className="mb-6 text-gray-500">Get started by adding your first Vehicle</p>
                                    <Link href="/vehicle/create">
                                        <Button>
                                            <PlusIcon className="mr-2 h-4 w-4" />
                                            Add Vehicle
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                        <tr className="border-b bg-gray-50/50">
                                            <th className="p-4 text-left font-semibold text-gray-700">License Plate</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">Model</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">Brand</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">Color</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">VIN</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">Year</th>
                                            <th className="p-4 text-left font-semibold text-gray-700">Status</th>
                                            <th className="p-4 text-center font-semibold text-gray-700">Actions</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                vehicles.data.map((vehicle) => (
                                                    <tr key={vehicle.id} className="border-b transition-colors duration-150 hover:bg-blue-50/30">
                                                        <td className="p-4">
                                                            <div className="font-medium text-gray-900">{vehicle.license_plate}</div>
                                                            <div className="text-sm text-gray-500">ID: {vehicle.id}</div>
                                                        </td>
                                                        <td className="p-4">{vehicle.model}</td>
                                                        <td className="p-4">{vehicle.brand}</td>
                                                        <td className="p-4">{vehicle.color}</td>
                                                        <td className="p-4">{vehicle.vin}</td>
                                                        <td className="p-4">{vehicle.year}</td>
                                                        <td className="p-4">
                                                            <Badge className={`${getStatusColor(vehicle.status)} border px-2.5 py-1 font-medium`}>
                                                                {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                                                            </Badge>
                                                        </td>
                                                        <td className="p-4">
                                                            <div className="flex items-center justify-center space-x-2">
                                                                <Link
                                                                    className="h-9 w-9 p-0 hover:bg-blue-100 hover:text-blue-600 flex justify-center items-center rounded-xl"
                                                                    title="View Details"
                                                                    href={`/vehicle/${vehicle.id}`}
                                                                >
                                                                    <EyeIcon className="h-4 w-4" />
                                                                </Link>
                                                                <Link
                                                                    className="h-9 w-9 p-0 hover:bg-green-100 hover:text-green-600 flex justify-center items-center rounded-xl"
                                                                    title="Edit Vehicle"
                                                                    href={ `/vehicle/${vehicle.id}/edit` }
                                                                >
                                                                    <PencilIcon className="h-4 w-4" />
                                                                </Link>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-9 w-9 p-0 hover:bg-red-100 hover:text-red-600"
                                                                    title="Delete Customer"
                                                                    onClick={()=> {handleDeleteClick(vehicle)}}
                                                                >
                                                                    <TrashIcon className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            )
                        }
                    </CardContent>
                </Card>
            </div>


            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-red-600">
                            <TrashIcon className="h-5 w-5" />
                            Delete Customer
                        </DialogTitle>
                        <DialogDescription className="text-gray-600">
                            This action cannot be undone. This will permanently delete
                            {vehicleToDelete && (
                                <span className="font-semibold text-gray-800">
                                            {' '}
                                    {vehicleToDelete.license_plate} {vehicleToDelete.brand}
                                        </span>
                            )}{' '}
                            and remove all their data from the system.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2">
                        <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} className="border-gray-300">
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleConfirmDelete} className="bg-red-600 hover:bg-red-700">
                            <TrashIcon className="mr-2 h-4 w-4" />
                            Delete Vehicle
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
};

export default VehicleManage;
