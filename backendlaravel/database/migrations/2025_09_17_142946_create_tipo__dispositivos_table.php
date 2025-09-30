<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('tipos_dispositivo', function (Blueprint $table) {
            $table->bigIncrements('id_tipo'); // PK personalizada
            $table->string('tipo', 100);      // nombre del tipo de dispositivo
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tipos_dispositivo');
    }
};
