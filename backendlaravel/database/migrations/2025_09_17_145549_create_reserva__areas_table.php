<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reserva_areas', function (Blueprint $table) {
            $table->id('id_reserva');
            $table->dateTime('fecha_ini');
            $table->dateTime('fecha_fin');
            $table->string('estado', 50);
            $table->decimal('costo_total', 10, 2);
            $table->unsignedBigInteger('id_area_comun');
            $table->unsignedBigInteger('id_residente');

            $table->timestamps();

            $table->foreign('id_area_comun')
                ->references('id_area_comun')
                ->on('areas_comunes')
                ->onDelete('cascade');

            $table->foreign('id_residente')
                ->references('id_residente')
                ->on('residentes')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reserva_areas');
    }
};
