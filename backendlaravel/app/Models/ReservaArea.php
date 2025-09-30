<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReservaArea extends Model
{
    protected $table = 'reserva_areas';
    protected $primaryKey = 'id_reserva';

    protected $fillable = [
        'fecha_ini',
        'fecha_fin',
        'estado',
        'costo_total',
        'id_area_comun',
        'id_residente',
    ];

    // Relación con Área Común
    public function areaComun()
    {
        return $this->belongsTo(AreaComun::class, 'id_area_comun', 'id_area_comun');
    }

    // Relación con Residente
    public function residente()
    {
        return $this->belongsTo(Residente::class, 'id_residente', 'id_residente');
    }

    // Una reserva puede tener muchos pagos
    public function pagos()
    {
        return $this->hasMany(Pago::class, 'id_reserva', 'id_reserva');
    }
}
