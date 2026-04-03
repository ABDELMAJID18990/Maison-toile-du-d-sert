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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();

            $table->string('client_name');
            $table->string('client_email');
            $table->string('client_phone', 20)->nullable();

            $table->date('check_in_date');
            $table->date('check_out_date');

            $table->decimal('total_price', 8, 2);
            $table->enum('status', ['pending', 'confirmed', 'cancelled', 'completed'])->default('pending');
            $table->text('special_requests')->nullable();

            $table->foreignId('accommodation_id')->nullable()->constrained('accommodations', 'id')->onDelete('set null');
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('set null');  // Le ->nullable() est OBLIGATOIRE pour le mode invité.

            $table->timestamps();



        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
