<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AutenticacionMultifactor extends Model
{
    protected $table = 'autenticacion_multifactors';
    protected $primaryKey = 'id_auth';

    protected $fillable = [
        'metodo_1',
        'metodo_2',
        'id_persona',
    ];

    // Relación inversa: pertenece a una persona
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }
}
