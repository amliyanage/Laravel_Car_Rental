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
        Schema::table('bookings', function (Blueprint $table) {
            // Check if columns exist and add them if they don't
            if (!Schema::hasColumn('bookings', 'return_date')) {
                $table->date('return_date')->after('pickup_date');
            }
            if (!Schema::hasColumn('bookings', 'pickup_time')) {
                $table->time('pickup_time')->default('09:00:00')->after('return_date');
            }
            if (!Schema::hasColumn('bookings', 'return_time')) {
                $table->time('return_time')->default('18:00:00')->after('pickup_time');
            }
            if (!Schema::hasColumn('bookings', 'pickup_location')) {
                $table->string('pickup_location')->nullable()->after('return_time');
            }
            if (!Schema::hasColumn('bookings', 'return_location')) {
                $table->string('return_location')->nullable()->after('pickup_location');
            }
            if (!Schema::hasColumn('bookings', 'total_amount')) {
                $table->decimal('total_amount', 10, 2)->default(0)->after('return_location');
            }
            if (!Schema::hasColumn('bookings', 'deposit_amount')) {
                $table->decimal('deposit_amount', 10, 2)->default(0)->after('total_amount');
            }
            if (!Schema::hasColumn('bookings', 'discount_amount')) {
                $table->decimal('discount_amount', 10, 2)->default(0)->after('deposit_amount');
            }
            if (!Schema::hasColumn('bookings', 'status')) {
                $table->enum('status', ['pending', 'confirmed', 'active', 'completed', 'cancelled'])->default('pending')->after('discount_amount');
            }
            if (!Schema::hasColumn('bookings', 'payment_status')) {
                $table->enum('payment_status', ['pending', 'partial', 'paid', 'refunded'])->default('pending')->after('status');
            }
            if (!Schema::hasColumn('bookings', 'notes')) {
                $table->text('notes')->nullable()->after('payment_status');
            }
            if (!Schema::hasColumn('bookings', 'terms_conditions')) {
                $table->text('terms_conditions')->nullable()->after('notes');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn([
                'return_date', 'pickup_time', 'return_time', 'pickup_location',
                'return_location', 'total_amount', 'deposit_amount', 'discount_amount',
                'status', 'payment_status', 'notes', 'terms_conditions'
            ]);
        });
    }
};
