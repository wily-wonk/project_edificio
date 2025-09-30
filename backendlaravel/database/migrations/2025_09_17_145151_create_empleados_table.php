<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('empleados', function (Blueprint $table) {
            $table->id('id_empleado');
            $table->string('cargo');
            $table->string('turno');
            $table->decimal('sueldo', 10, 2);

            $table->foreignId('id_persona')
                ->constrained('personas', 'id_persona')
                ->onDelete('cascade');

            $table->foreignId('id_solicitud')
                ->nullable()
                ->constrained('solicitudes', 'id_solicitud')
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('empleados');
    }
};
