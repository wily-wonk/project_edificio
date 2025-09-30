<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('eventos_seguridad', function (Blueprint $table) {
            $table->bigIncrements('id_eve_seg'); // PK personalizada
            $table->string('tipo', 100);
            $table->dateTime('fecha_hora');
            $table->string('resultado', 100)->nullable();
            $table->string('nivel_riesgo', 50);
            $table->string('evidencia_url')->nullable();
            $table->string('metodo_autenticacion', 100)->nullable();

            // Relación con dispositivo
            $table->unsignedBigInteger('id_dispositivo');
            $table->foreign('id_dispositivo')
                ->references('id_dispositivo')
                ->on('dispositivos')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('eventos_seguridad');
    }
};
