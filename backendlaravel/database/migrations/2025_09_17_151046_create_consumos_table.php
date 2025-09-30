<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('consumos', function (Blueprint $table) {
            $table->id('id_consumo');
            $table->date('periodo_ini');
            $table->date('periodo_fin');
            $table->decimal('lectura_inicial', 10, 2);
            $table->decimal('lectura_final', 10, 2);
            $table->decimal('consumo_calculado', 10, 2);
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

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('consumos');
    }
};
