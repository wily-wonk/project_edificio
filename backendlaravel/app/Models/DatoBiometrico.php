<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DatoBiometrico extends Model
{
    protected $table = 'dato_biometricos';
    protected $primaryKey = 'id_biometrico';

    protected $fillable = [
        'tipo',
        'datos_cifrados',
        'id_persona',
    ];

    // Relación inversa: pertenece a una persona
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }
}
