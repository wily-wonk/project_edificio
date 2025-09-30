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
        Schema::create('departamentos', function (Blueprint $table) {
            $table->id('id_departamento');
            $table->integer('nro_piso');
            $table->string('nro_depa');
            $table->integer('habitaciones');
            $table->string('estado', 50);
            $table->decimal('metros2', 8, 2);
            $table->foreignId('id_edificio')->constrained('edificios', 'id_edificio')->onDelete('cascade');
            $table->foreignId('id_contrato')->nullable()->constrained('contratos', 'id_contrato')->onDelete('set null');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('departamentos');
    }
};
