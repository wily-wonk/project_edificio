<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('notificaciones', function (Blueprint $table) {
            $table->bigIncrements('id_notificacion'); // PK personalizada
            $table->string('titulo');
            $table->text('mensaje');
            $table->boolean('leida')->default(false);
            $table->dateTime('fecha_envio');

            // Relaciones
            $table->unsignedBigInteger('id_residente');
            $table->unsignedBigInteger('id_empleado')->nullable();
            $table->unsignedBigInteger('id_pago')->nullable();
            $table->unsignedBigInteger('id_eve_seg')->nullable(); // Relación con EventoSeguridad

            $table->foreign('id_residente')
                ->references('id_residente')
                ->on('residentes')
                ->onDelete('cascade');

            $table->foreign('id_empleado')
                ->references('id_empleado')
                ->on('empleados')
                ->onDelete('set null');

            $table->foreign('id_pago')
                ->references('id_pago')
                ->on('pagos')
                ->onDelete('set null');

            $table->foreign('id_eve_seg')
                ->references('id_eve_seg')
                ->on('eventos_seguridad')
                ->onDelete('set null');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notificaciones');
    }
};
