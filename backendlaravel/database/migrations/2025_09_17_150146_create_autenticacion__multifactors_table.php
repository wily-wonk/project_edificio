<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('autenticacion_multifactors', function (Blueprint $table) {
            $table->id('id_auth');
            $table->string('metodo_1', 50);
            $table->string('metodo_2', 50);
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
        Schema::dropIfExists('autenticacion_multifactors');
    }
};
