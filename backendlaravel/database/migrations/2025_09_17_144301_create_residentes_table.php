<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('residentes', function (Blueprint $table) {
            $table->id('id_residente');
            $table->string('relacion_titular');
            $table->date('fecha_inicio_residencia');
            $table->date('fecha_fin_residencia')->nullable();
            $table->boolean('es_encargado')->default(false);

            $table->foreignId('id_persona')
                ->constrained('personas', 'id_persona')
                ->onDelete('cascade');

            $table->foreignId('id_departamento')
                ->constrained('departamentos', 'id_departamento')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('residentes');
    }
};
