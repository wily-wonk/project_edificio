<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pagos', function (Blueprint $table) {
            $table->id('id_pago');
            $table->string('concepto', 150);
            $table->date('periodo_ini');
            $table->date('periodo_fin');
            $table->string('metodo', 50);
            $table->decimal('costo_total', 10, 2);

            // FK a servicio
            $table->unsignedBigInteger('id_servicio');
            $table->foreign('id_servicio')
                ->references('id_servicio')
                ->on('servicios')
                ->onDelete('cascade');

            // FK a departamento
            $table->unsignedBigInteger('id_departamento');
            $table->foreign('id_departamento')
                ->references('id_departamento')
                ->on('departamentos')
                ->onDelete('cascade');

            // FK a reserva
            $table->unsignedBigInteger('id_reserva');
            $table->foreign('id_reserva')
                ->references('id_reserva')
                ->on('reserva_areas')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pagos');
    }
};
