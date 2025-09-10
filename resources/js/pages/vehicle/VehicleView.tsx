import { Head, Link } from '@inertiajs/react';
import { BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon } from 'lucide-react';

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
    vehicle : Vehicle
}

const VehicleView = ({ vehicle } : Props) => {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Vehicle Management',
            href: '/vehicle',
        },
        {
            title: vehicle.license_plate,
            href: '/vehicle/'+vehicle.id,
        }
    ];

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
            <Head title="Customer Management" />

            <div className="space-y-6 p-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold">
                                    {vehicle.license_plate}
                                </h1>
                                <Badge className={getStatusColor(vehicle.status)}>
                                    {vehicle.status}
                                </Badge>
                            </div>
                            <p className="text-muted-foreground">
                                Vehicle Details
                            </p>
                        </div>
                    </div>
                    <Link href="/vehicle">
                        <Button variant="outline" size="sm">
                            <ArrowLeftIcon className="w-4 h-4 mr-2" />
                            Back
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Vehicle Brand</p>
                        <p className="text-sm">{vehicle.brand}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Vehicle Model</p>
                        <p className="text-sm">{vehicle.model}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Vehicle Year</p>
                        <p className="text-sm">{vehicle.year}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">License Plate</p>
                        <p className="text-sm">{vehicle.license_plate}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">VIN</p>
                        <p className="text-sm">{vehicle.vin}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Color</p>
                        <p className="text-sm">{vehicle.color}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Fuel Type</p>
                        <p className="text-sm">{vehicle.fuel_type}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Transmission</p>
                        <p className="text-sm">{vehicle.transmission}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Seats</p>
                        <p className="text-sm">{vehicle.seats}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Engine Capacity</p>
                        <p className="text-sm">{vehicle.engine_capacity}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Mileage</p>
                        <p className="text-sm">{vehicle.mileage}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Daily Rate</p>
                        <p className="text-sm">{vehicle.daily_rate}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Status</p>
                        <p className="text-sm">{vehicle.status}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Category</p>
                        <p className="text-sm">{vehicle.category}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Insurance Policy</p>
                        <p className="text-sm">{vehicle.insurance_policy || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Insurance Expiry</p>
                        <p className="text-sm">{vehicle.insurance_expiry || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Registration Expiry</p>
                        <p className="text-sm">{vehicle.registration_expiry || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Last Service Date</p>
                        <p className="text-sm">{vehicle.last_service_date || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Next Service Date</p>
                        <p className="text-sm">{vehicle.next_service_date || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Features</p>
                        <p className="text-sm">{vehicle.features || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Description</p>
                        <p className="text-sm">{vehicle.description || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Location</p>
                        <p className="text-sm">{vehicle.location || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Active</p>
                        <p className="text-sm">{vehicle.is_active ? 'Yes' : 'No'}</p>
                    </div>
                </div>

            </div>
        </AppLayout>
    );
}

export default VehicleView;
