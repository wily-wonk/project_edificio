<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ConsentimientoDigital extends Model
{
    protected $table = 'consentimiento_digital';
    protected $primaryKey = 'id_consentimiento';

    protected $fillable = [
        'finalidad',
        'fecha',
        'revocado',
        'id_persona',
    ];

    // Relación inversa: pertenece a una persona
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }
}
