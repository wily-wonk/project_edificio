<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('facturas', function (Blueprint $table) {
            $table->bigIncrements('id_factura'); // PK personalizada
            $table->date('fecha_emision');
            $table->decimal('monto_total', 10, 2);

            // Relaciones
            $table->unsignedBigInteger('id_residente');
            $table->unsignedBigInteger('id_consumo');
            $table->unsignedBigInteger('id_pago'); // Nueva relación con Pago

            $table->foreign('id_residente')
                ->references('id_residente')
                ->on('residentes')
                ->onDelete('cascade');

            $table->foreign('id_consumo')
                ->references('id_consumo')
                ->on('consumos')
                ->onDelete('cascade');

            $table->foreign('id_pago')
                ->references('id_pago')
                ->on('pagos')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('facturas');
    }
};
