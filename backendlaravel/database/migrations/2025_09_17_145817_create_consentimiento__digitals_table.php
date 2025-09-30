<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('consentimiento_digital', function (Blueprint $table) {
            $table->id('id_consentimiento');
            $table->string('finalidad', 255);
            $table->date('fecha');
            $table->boolean('revocado')->default(false);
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
        Schema::dropIfExists('consentimiento_digital');
    }
};
