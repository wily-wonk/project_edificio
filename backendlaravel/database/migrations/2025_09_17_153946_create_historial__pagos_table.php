<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('historial_pagos', function (Blueprint $table) {
            $table->id('id_historial_pago');
            $table->date('fecha');
            $table->decimal('monto', 10, 2);
            $table->string('estado', 50);
            $table->integer('retraso_dias')->default(0);
            $table->unsignedBigInteger('id_pago');
            $table->timestamps();

            $table->foreign('id_pago')
                ->references('id_pago')
                ->on('pagos')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('historial_pagos');
    }
};
