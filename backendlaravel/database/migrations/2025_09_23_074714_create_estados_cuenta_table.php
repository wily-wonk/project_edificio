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
        Schema::create('estados_cuenta', function (Blueprint $table) {
            $table->id('id_estado');
            $table->unsignedBigInteger('id_residente');
            $table->unsignedBigInteger('id_departamento');
            $table->string('periodo', 7); // YYYY-MM format
            $table->decimal('saldo_anterior', 10, 2)->default(0);
            $table->decimal('cargos_mes', 10, 2)->default(0);
            $table->decimal('pagos_mes', 10, 2)->default(0);
            $table->decimal('saldo_actual', 10, 2)->default(0);
            $table->timestamp('fecha_generacion')->nullable();
            $table->text('observaciones')->nullable();
            $table->timestamps();

            // Foreign key constraints
            $table->foreign('id_residente')->references('id_residente')->on('residentes')->onDelete('cascade');
            $table->foreign('id_departamento')->references('id_departamento')->on('departamentos')->onDelete('cascade');

            // Indexes
            $table->index(['id_residente']);
            $table->index(['id_departamento']);
            $table->index(['periodo']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('estados_cuenta');
    }
};
