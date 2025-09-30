<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Credencial extends Model
{
    protected $table = 'credenciales';
    protected $primaryKey = 'id_credencial';

    protected $fillable = [
        'estado',
        'tipo_acceso',
        'nivel_acceso',
        'id_persona',
    ];

    // Relación inversa: una credencial pertenece a una persona
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }
}
