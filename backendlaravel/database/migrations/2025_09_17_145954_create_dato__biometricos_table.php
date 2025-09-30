<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dato_biometricos', function (Blueprint $table) {
            $table->id('id_biometrico');
            $table->string('tipo', 50);
            $table->text('datos_cifrados');
            $table->unsignedBigInteger('id_persona');
            $table->timestamps();

            $table->foreign('id_persona')
                ->references('id_persona')
                ->on('personas')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dato_biometricos');
    }
};
