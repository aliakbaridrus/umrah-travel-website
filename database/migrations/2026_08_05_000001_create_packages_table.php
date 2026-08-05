<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('packages', function (Blueprint $table) {
            $table->id();
            $table->string('tier');
            $table->string('days');
            $table->string('tagline')->nullable();
            $table->unsignedBigInteger('price_num');
            $table->string('price');
            $table->unsignedTinyInteger('hotel_star')->default(4);
            $table->string('hotel_name');
            $table->string('airline');
            $table->string('month');
            $table->string('badge')->nullable();
            $table->boolean('popular')->default(false);
            $table->json('features')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('packages');
    }
};
