import { Head, Link, useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Dashboard", href: "/dashboard" },
    { title: "Customer Management", href: "/customers" },
    { title: "Vehicle Management", href: "/vehicle" },
];

const VehicleCreate = () => {
    const { data, setData, post, processing, errors } = useForm({
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        license_plate: "",
        vin: "",
        color: "",

        fuel_type: "petrol" as "petrol" | "diesel" | "hybrid" | "electric",
        transmission: "manual" as "manual" | "automatic",
        seats: 4,
        engine_capacity: 1.0,
        mileage: 0,

        daily_rate: 0.0,
        status: "available" as "available" | "rented" | "maintenance" | "out_of_service",
        category: "economy" as
            | "economy"
            | "compact"
            | "midsize"
            | "fullsize"
            | "luxury"
            | "suv"
            | "van",

        insurance_policy: "",
        insurance_expiry: "",
        registration_expiry: "",
        last_service_date: "",
        next_service_date: "",

        features: "",
        description: "",
        images: [] as string[],
        is_active: true,

        location: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/vehicle");
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vehicle Management" />

            <div className="space-y-6 p-10">
                <div className="flex w-full justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Add New Vehicle</h1>
                        <p className="text-muted-foreground">
                            Add a new vehicle to your car rental system
                        </p>
                    </div>
                    <Link href="/vehicle">
                        <Button variant="outline" size="sm">
                            <ArrowLeftIcon className="w-4 h-4 mr-2" />
                            Back
                        </Button>
                    </Link>
                </div>

                <Card className="border-0 shadow-none p-10">
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Brand */}
                                <div className="space-y-2">
                                    <Label htmlFor="brand">Brand *</Label>
                                    <Input
                                        id="brand"
                                        type="text"
                                        value={data.brand}
                                        onChange={(e) => setData("brand", e.target.value)}
                                        className={errors.brand ? "border-red-500" : ""}
                                    />
                                    {errors.brand && <p className="text-sm text-red-500">{errors.brand}</p>}
                                </div>

                                {/* Model */}
                                <div className="space-y-2">
                                    <Label htmlFor="model">Model *</Label>
                                    <Input
                                        id="model"
                                        type="text"
                                        value={data.model}
                                        onChange={(e) => setData("model", e.target.value)}
                                        className={errors.model ? "border-red-500" : ""}
                                    />
                                    {errors.model && <p className="text-sm text-red-500">{errors.model}</p>}
                                </div>

                                {/* Year */}
                                <div className="space-y-2">
                                    <Label htmlFor="year">Year *</Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        value={data.year}
                                        onChange={(e) => setData("year", Number(e.target.value))}
                                        className={errors.year ? "border-red-500" : ""}
                                    />
                                    {errors.year && <p className="text-sm text-red-500">{errors.year}</p>}
                                </div>

                                {/* License Plate */}
                                <div className="space-y-2">
                                    <Label htmlFor="license_plate">License Plate *</Label>
                                    <Input
                                        id="license_plate"
                                        type="text"
                                        value={data.license_plate}
                                        onChange={(e) => setData("license_plate", e.target.value)}
                                        className={errors.license_plate ? "border-red-500" : ""}
                                    />
                                    {errors.license_plate && <p className="text-sm text-red-500">{errors.license_plate}</p>}
                                </div>

                                {/* VIN */}
                                <div className="space-y-2">
                                    <Label htmlFor="vin">VIN *</Label>
                                    <Input
                                        id="vin"
                                        type="text"
                                        value={data.vin}
                                        onChange={(e) => setData("vin", e.target.value)}
                                        className={errors.vin ? "border-red-500" : ""}
                                    />
                                    {errors.vin && <p className="text-sm text-red-500">{errors.vin}</p>}
                                </div>

                                {/* Color */}
                                <div className="space-y-2">
                                    <Label htmlFor="color">Color *</Label>
                                    <Input
                                        id="color"
                                        type="text"
                                        value={data.color}
                                        onChange={(e) => setData("color", e.target.value)}
                                        className={errors.color ? "border-red-500" : ""}
                                    />
                                    {errors.color && <p className="text-sm text-red-500">{errors.color}</p>}
                                </div>
                            </div>

                            {/* Vehicle Specs */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Fuel Type */}
                                <div className="space-y-2">
                                    <Label>Fuel Type *</Label>
                                    <Select value={data.fuel_type} onValueChange={(val) => setData("fuel_type", val as any)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Fuel Type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="petrol">Petrol</SelectItem>
                                            <SelectItem value="diesel">Diesel</SelectItem>
                                            <SelectItem value="hybrid">Hybrid</SelectItem>
                                            <SelectItem value="electric">Electric</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.fuel_type && <p className="text-sm text-red-500">{errors.fuel_type}</p>}
                                </div>

                                {/* Transmission */}
                                <div className="space-y-2">
                                    <Label>Transmission *</Label>
                                    <Select value={data.transmission} onValueChange={(val) => setData("transmission", val as any)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Transmission" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="manual">Manual</SelectItem>
                                            <SelectItem value="automatic">Automatic</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.transmission && <p className="text-sm text-red-500">{errors.transmission}</p>}
                                </div>

                                {/* Seats */}
                                <div className="space-y-2">
                                    <Label htmlFor="seats">Seats *</Label>
                                    <Input
                                        id="seats"
                                        type="number"
                                        value={data.seats}
                                        onChange={(e) => setData("seats", Number(e.target.value))}
                                        className={errors.seats ? "border-red-500" : ""}
                                    />
                                    {errors.seats && <p className="text-sm text-red-500">{errors.seats}</p>}
                                </div>

                                {/* Engine Capacity */}
                                <div className="space-y-2">
                                    <Label htmlFor="engine_capacity">Engine Capacity (L) *</Label>
                                    <Input
                                        id="engine_capacity"
                                        type="number"
                                        step="0.1"
                                        value={data.engine_capacity}
                                        onChange={(e) => setData("engine_capacity", Number(e.target.value))}
                                        className={errors.engine_capacity ? "border-red-500" : ""}
                                    />
                                    {errors.engine_capacity && <p className="text-sm text-red-500">{errors.engine_capacity}</p>}
                                </div>

                                {/* Mileage */}
                                <div className="space-y-2">
                                    <Label htmlFor="mileage">Mileage *</Label>
                                    <Input
                                        id="mileage"
                                        type="number"
                                        value={data.mileage}
                                        onChange={(e) => setData("mileage", Number(e.target.value))}
                                        className={errors.mileage ? "border-red-500" : ""}
                                    />
                                    {errors.mileage && <p className="text-sm text-red-500">{errors.mileage}</p>}
                                </div>

                                {/* Daily Rate */}
                                <div className="space-y-2">
                                    <Label htmlFor="daily_rate">Daily Rate ($) *</Label>
                                    <Input
                                        id="daily_rate"
                                        type="number"
                                        step="0.01"
                                        value={data.daily_rate}
                                        onChange={(e) => setData("daily_rate", Number(e.target.value))}
                                        className={errors.daily_rate ? "border-red-500" : ""}
                                    />
                                    {errors.daily_rate && <p className="text-sm text-red-500">{errors.daily_rate}</p>}
                                </div>
                            </div>

                            {/* Status & Category */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Status *</Label>
                                    <Select value={data.status} onValueChange={(val) => setData("status", val as any)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="available">Available</SelectItem>
                                            <SelectItem value="rented">Rented</SelectItem>
                                            <SelectItem value="maintenance">Maintenance</SelectItem>
                                            <SelectItem value="out_of_service">Out of Service</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label>Category *</Label>
                                    <Select value={data.category} onValueChange={(val) => setData("category", val as any)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="economy">Economy</SelectItem>
                                            <SelectItem value="compact">Compact</SelectItem>
                                            <SelectItem value="midsize">Midsize</SelectItem>
                                            <SelectItem value="fullsize">Fullsize</SelectItem>
                                            <SelectItem value="luxury">Luxury</SelectItem>
                                            <SelectItem value="suv">SUV</SelectItem>
                                            <SelectItem value="van">Van</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
                                </div>
                            </div>

                            {/* Insurance & Dates */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="insurance_policy">Insurance Policy</Label>
                                    <Input
                                        id="insurance_policy"
                                        type="text"
                                        value={data.insurance_policy}
                                        onChange={(e) => setData("insurance_policy", e.target.value)}
                                    />
                                    {errors.insurance_policy && <p className="text-sm text-red-500">{errors.insurance_policy}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="insurance_expiry">Insurance Expiry</Label>
                                    <Input
                                        id="insurance_expiry"
                                        type="date"
                                        value={data.insurance_expiry}
                                        onChange={(e) => setData("insurance_expiry", e.target.value)}
                                    />
                                    {errors.insurance_expiry && <p className="text-sm text-red-500">{errors.insurance_expiry}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="registration_expiry">Registration Expiry</Label>
                                    <Input
                                        id="registration_expiry"
                                        type="date"
                                        value={data.registration_expiry}
                                        onChange={(e) => setData("registration_expiry", e.target.value)}
                                    />
                                    {errors.registration_expiry && <p className="text-sm text-red-500">{errors.registration_expiry}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="last_service_date">Last Service Date</Label>
                                    <Input
                                        id="last_service_date"
                                        type="date"
                                        value={data.last_service_date}
                                        onChange={(e) => setData("last_service_date", e.target.value)}
                                    />
                                    {errors.last_service_date && <p className="text-sm text-red-500">{errors.last_service_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="next_service_date">Next Service Date</Label>
                                    <Input
                                        id="next_service_date"
                                        type="date"
                                        value={data.next_service_date}
                                        onChange={(e) => setData("next_service_date", e.target.value)}
                                    />
                                    {errors.next_service_date && <p className="text-sm text-red-500">{errors.next_service_date}</p>}
                                </div>
                            </div>

                            {/* Extra Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        type="text"
                                        value={data.location}
                                        onChange={(e) => setData("location", e.target.value)}
                                    />
                                    {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label>Active</Label>
                                    <Select
                                        value={data.is_active ? "true" : "false"}
                                        onValueChange={(val) => setData("is_active", val === "true")}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Active Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="true">Active</SelectItem>
                                            <SelectItem value="false">Inactive</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.is_active && <p className="text-sm text-red-500">{errors.is_active}</p>}
                                </div>
                            </div>

                            {/* Features & Description */}
                            <div className="space-y-4">
                                <Label htmlFor="features">Features</Label>
                                <Textarea
                                    id="features"
                                    value={data.features}
                                    onChange={(e) => setData("features", e.target.value)}
                                />
                                {errors.features && <p className="text-sm text-red-500">{errors.features}</p>}

                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData("description", e.target.value)}
                                />
                                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
                            </div>

                            {/* Submit */}
                            <div className="flex justify-end">
                                <Button type="submit" disabled={processing}>
                                    {processing ? "Saving..." : "Save Vehicle"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
};

export default VehicleCreate;
