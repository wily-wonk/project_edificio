<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Consumo extends Model
{
    protected $table = 'consumos';
    protected $primaryKey = 'id_consumo';

    protected $fillable = [
        'periodo_ini',
        'periodo_fin',
        'lectura_inicial',
        'lectura_final',
        'consumo_calculado',
        'costo_total',
        'id_servicio',
        'id_departamento',
    ];

    // Relaciones --------------------------

    public function servicio()
    {
        return $this->belongsTo(Servicio::class, 'id_servicio', 'id_servicio');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento', 'id_departamento');
    }

    public function facturas()
    {
        return $this->hasMany(Factura::class, 'id_consumo', 'id_consumo');
    }


    public function historialConsumos()
    {
        return $this->hasMany(HistorialConsumo::class, 'id_consumo', 'id_consumo');
    }
}
