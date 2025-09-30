<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contrato extends Model
{
    protected $table = 'contratos';
    protected $primaryKey = 'id_contrato';

    protected $fillable = [
        'fecha_ini',
        'fecha_fin',
        'monto_mensual',
        'estado',
        'archivo_url',
        'id_persona',
    ];

    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona');
    }
    public function departamentos()
    {
        return $this->hasMany(Departamento::class, 'id_contrato');
    }
}
