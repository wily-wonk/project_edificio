<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('contratos', function (Blueprint $table) {
            $table->id('id_contrato');
            $table->date('fecha_ini');
            $table->date('fecha_fin')->nullable();
            $table->decimal('monto_mensual', 10, 2);
            $table->string('estado', 50);
            $table->string('archivo_url')->nullable();
            $table->foreignId('id_persona')->constrained('personas', 'id_persona')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contratos');
    }
};
