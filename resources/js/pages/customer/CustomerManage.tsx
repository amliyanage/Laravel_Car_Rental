import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { CreditCardIcon, EyeIcon, MailIcon, PencilIcon, PhoneIcon, PlusIcon, TrashIcon, UsersIcon } from 'lucide-react';
import { useState } from 'react';

interface Customer {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    license_number: string;
    license_expiry: string;
    status: 'active' | 'inactive' | 'suspended';
    created_at: string;
}

interface Props {
    customers: {
        data: Customer[];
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

export default function CustomerManage({ customers }: Props) {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

    const handleDeleteClick = (customer: Customer) => {
        setCustomerToDelete(customer);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (customerToDelete) {
            router.delete(`/customers/${customerToDelete.id}`, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                    setCustomerToDelete(null);
                },
            });
        }
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
                return 'text-emerald-700 bg-emerald-50 border-emerald-200';
            case 'pending':
                return 'text-amber-700 bg-amber-50 border-amber-200';
            case 'inactive':
                return 'text-red-700 bg-red-50 border-red-200';
            case 'suspended':
                return 'text-orange-700 bg-orange-50 border-orange-200';
            default:
                return 'text-gray-700 bg-gray-50 border-gray-200';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customer Management" />

            <div className="min-h-screen bg-white-to-br from-slate-50 to-blue-50/30 p-4 md:p-6 lg:p-8">
                <div className="mx-auto max-w-full space-y-8">
                    {/* Header Section */}
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2">
                                    <UsersIcon className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
                                    <p className="mt-1 text-gray-600">Manage your car rental customers and their information</p>
                                </div>
                            </div>
                        </div>
                        <Link href="/customers/create">
                            <Button size="lg" className="bg-black shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl">
                                <PlusIcon className="mr-2 h-5 w-5" />
                                Add New Customer
                            </Button>
                        </Link>
                    </div>

                    {/* Customer Table */}
                    <Card className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-none">
                        <CardContent className="p-0">
                            {customers.data.length === 0 ? (
                                <div className="py-12 text-center">
                                    <UsersIcon className="mx-auto mb-4 h-16 w-16 text-gray-300" />
                                    <h3 className="mb-2 text-lg font-medium text-gray-900">No customers found</h3>
                                    <p className="mb-6 text-gray-500">Get started by adding your first customer</p>
                                    <Link href="/customers/create">
                                        <Button>
                                            <PlusIcon className="mr-2 h-4 w-4" />
                                            Add Customer
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b bg-gray-50/50">
                                                <th className="p-4 text-left font-semibold text-gray-700">Customer</th>
                                                <th className="p-4 text-left font-semibold text-gray-700">Contact</th>
                                                <th className="p-4 text-left font-semibold text-gray-700">License</th>
                                                <th className="p-4 text-left font-semibold text-gray-700">Status</th>
                                                <th className="p-4 text-left font-semibold text-gray-700">Joined</th>
                                                <th className="p-4 text-center font-semibold text-gray-700">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {customers.data.map((customer) => (
                                                <tr key={customer.id} className="border-b transition-colors duration-150 hover:bg-blue-50/30">
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-3">
                                                            <div>
                                                                <div className="font-medium text-gray-900">
                                                                    {customer.first_name} {customer.last_name}
                                                                </div>
                                                                <div className="text-sm text-gray-500">ID: {customer.id}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="space-y-1">
                                                            <div className="flex items-center text-sm text-gray-700">
                                                                <MailIcon className="mr-2 h-4 w-4 text-gray-400" />
                                                                {customer.email}
                                                            </div>
                                                            {customer.phone && (
                                                                <div className="flex items-center text-sm text-gray-700">
                                                                    <PhoneIcon className="mr-2 h-4 w-4 text-gray-400" />
                                                                    {customer.phone}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center text-sm">
                                                            <CreditCardIcon className="mr-2 h-4 w-4 text-gray-400" />
                                                            <div>
                                                                <div className="font-medium text-gray-900">{customer.license_number}</div>
                                                                <div className="text-xs text-gray-500">
                                                                    Exp: {formatDate(customer.license_expiry)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge className={`${getStatusColor(customer.status)} border px-2.5 py-1 font-medium`}>
                                                            {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4 text-sm text-gray-600">{formatDate(customer.created_at)}</td>
                                                    <td className="p-4">
                                                        <div className="flex items-center justify-center space-x-2">
                                                            <Link
                                                                className="h-9 w-9 p-0 hover:bg-blue-100 hover:text-blue-600 flex justify-center items-center rounded-xl"
                                                                title="View Details"
                                                                href={ '/customers/'+customer.id }
                                                            >
                                                                <EyeIcon className="h-4 w-4" />
                                                            </Link>
                                                            <Link
                                                                className="h-9 w-9 p-0 hover:bg-green-100 hover:text-green-600 flex justify-center items-center rounded-xl"
                                                                title="Edit Customer"
                                                                href={`/customers/${customer.id}/edit`}
                                                            >
                                                                <PencilIcon className="h-4 w-4" />
                                                            </Link>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-9 w-9 p-0 hover:bg-red-100 hover:text-red-600"
                                                                onClick={() => handleDeleteClick(customer)}
                                                                title="Delete Customer"
                                                            >
                                                                <TrashIcon className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Pagination */}
                    {customers.last_page > 1 && (
                        <div className="flex justify-end">
                            <div className="flex items-center space-x-1 rounded-lg bg-white p-1 shadow-lg">
                                {customers.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                                            link.active ? 'bg-blue-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                        } ${!link.url ? 'cursor-not-allowed opacity-50' : 'hover:shadow-sm'}`}
                                        preserveScroll
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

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
                                    {customerToDelete && (
                                        <span className="font-semibold text-gray-800">
                                            {' '}
                                            {customerToDelete.first_name} {customerToDelete.last_name}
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
                                    Delete Customer
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </AppLayout>
    );
}
