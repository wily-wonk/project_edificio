<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('dispositivos', function (Blueprint $table) {
            $table->bigIncrements('id_dispositivo'); // PK personalizada
            $table->string('tipo', 100);
            $table->string('marca', 100)->nullable();
            $table->string('modelo', 100)->nullable();
            $table->string('ubicacion', 150)->nullable();
            $table->string('estado', 50)->default('activo');
            $table->date('fecha')->nullable();
            $table->time('hora')->nullable();

            // 🔑 Relaciones
            $table->unsignedBigInteger('id_persona');
            $table->unsignedBigInteger('id_tipo');

            $table->foreign('id_persona')
                ->references('id_persona')
                ->on('personas')
                ->onDelete('cascade');

            $table->foreign('id_tipo')
                ->references('id_tipo')
                ->on('tipos_dispositivo')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dispositivos');
    }
};
