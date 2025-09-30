<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('edificios', function (Blueprint $table) {
            $table->id('id_edificio');
            $table->string('nombre', 150);
            $table->string('ubicacion', 255);
            $table->integer('nro_pisos');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('edificios');
    }
};
