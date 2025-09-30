<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AreaComun extends Model
{
    use HasFactory;

    protected $table = 'areas_comunes';
    protected $primaryKey = 'id_area_comun';

    protected $fillable = [
        'nombre',
        'ubicacion',
        'descripcion',
        'costo_hora',
        'id_edificio',
    ];

    // 🔹 Relación con edificio
    public function edificio()
    {
        return $this->belongsTo(Edificio::class, 'id_edificio', 'id_edificio');
    }

    // 🔹 Relación con reservas
    public function reservas()
    {
        return $this->hasMany(ReservaArea::class, 'id_area_comun', 'id_area_comun');
    }
}
