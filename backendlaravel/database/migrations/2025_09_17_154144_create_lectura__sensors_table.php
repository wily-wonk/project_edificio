<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lectura_sensor', function (Blueprint $table) {
            $table->id('id_lectura');
            $table->decimal('valor', 10, 2);
            $table->timestamp('fecha_hora');
            $table->unsignedBigInteger('id_sensor');
            $table->unsignedBigInteger('id_departamento');
            $table->timestamps();

            $table->foreign('id_sensor')
                ->references('id_sensor')
                ->on('sensor_iot')
                ->onDelete('cascade');

            $table->foreign('id_departamento')
                ->references('id_departamento')
                ->on('departamentos')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lectura_sensor');
    }
};
