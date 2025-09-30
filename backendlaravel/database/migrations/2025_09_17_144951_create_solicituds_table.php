<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('solicitudes', function (Blueprint $table) {
            $table->id('id_solicitud');
            $table->string('tipo');
            $table->text('descripcion');
            $table->string('prioridad');
            $table->string('estado');

            $table->foreignId('id_residente')
                ->constrained('residentes', 'id_residente')
                ->onDelete('cascade');

            $table->foreignId('id_departamento')
                ->constrained('departamentos', 'id_departamento')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('solicitudes');
    }
};
