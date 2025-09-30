<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Edificio extends Model
{
    protected $table = 'edificios';
    protected $primaryKey = 'id_edificio';

    protected $fillable = [
        'nombre',
        'ubicacion',
        'nro_pisos',
    ];
    // Si ya tienes departamentos:
    public function departamentos()
    {
        return $this->hasMany(Departamento::class, 'id_edificio', 'id_edificio');
    }

    // <-- Relación que faltaba: áreas comunes del edificio
    public function areasComunes()
    {
        return $this->hasMany(AreaComun::class, 'id_edificio', 'id_edificio');
    }
}
