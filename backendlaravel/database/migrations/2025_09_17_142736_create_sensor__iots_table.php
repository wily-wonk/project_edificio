<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sensor_iot', function (Blueprint $table) {
            $table->id('id_sensor');
            $table->string('tipo', 100);
            $table->string('ubicacion', 255);
            $table->string('marca', 100)->nullable();
            $table->string('modelo', 100)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sensor_iot');
    }
};
