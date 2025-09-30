<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('historial_consumos', function (Blueprint $table) {
            $table->id('id_historial_consumo');
            $table->date('fecha');
            $table->decimal('valor', 10, 2);
            $table->boolean('alerta_generada')->default(false);
            $table->unsignedBigInteger('id_consumo');
            $table->timestamps();

            $table->foreign('id_consumo')
                ->references('id_consumo')
                ->on('consumos')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('historial_consumos');
    }
};
