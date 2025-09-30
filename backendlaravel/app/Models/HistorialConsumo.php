<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HistorialConsumo extends Model
{
    protected $table = 'historial_consumos';
    protected $primaryKey = 'id_historial_consumo';

    protected $fillable = [
        'fecha',
        'valor',
        'alerta_generada',
        'id_consumo',
    ];

    // Relación inversa: pertenece a un consumo
    public function consumo()
    {
        return $this->belongsTo(Consumo::class, 'id_consumo', 'id_consumo');
    }
}
