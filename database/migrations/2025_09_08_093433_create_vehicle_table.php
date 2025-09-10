<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // database/migrations/xxxx_create_vehicles_table.php
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('brand');
            $table->string('model');
            $table->integer('year');
            $table->string('license_plate')->unique();
            $table->string('vin')->unique();
            $table->string('color');
            $table->enum('fuel_type', ['petrol','diesel','hybrid','electric']);
            $table->enum('transmission', ['manual','automatic']);
            $table->integer('seats');
            $table->decimal('engine_capacity',3,1);
            $table->integer('mileage')->default(0);
            $table->decimal('daily_rate',8,2);
            $table->enum('status',['available','rented','maintenance','out_of_service'])->default('available');
            $table->enum('category',['economy','compact','midsize','fullsize','luxury','suv','van'])->default('economy');
            $table->string('insurance_policy')->nullable();
            $table->date('insurance_expiry')->nullable();
            $table->date('registration_expiry')->nullable();
            $table->date('last_service_date')->nullable();
            $table->date('next_service_date')->nullable();
            $table->text('features')->nullable();
            $table->text('description')->nullable();
            $table->json('images')->nullable();
            $table->boolean('is_active')->default(true);
            $table->string('location')->nullable();
            $table->timestamps();

            $table->index(['status','category']);
            $table->index(['brand','model']);
            $table->index('is_active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
