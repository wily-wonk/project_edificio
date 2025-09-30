<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('areas_comunes', function (Blueprint $table) {
            $table->bigIncrements('id_area_comun');
            $table->string('nombre', 100);
            $table->string('ubicacion', 150)->nullable();
            $table->text('descripcion')->nullable();
            $table->decimal('costo_hora', 10, 2)->default(0);

            // FK con edificios
            $table->foreignId('id_edificio')
                ->constrained('edificios', 'id_edificio')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('areas_comunes');
    }
};
