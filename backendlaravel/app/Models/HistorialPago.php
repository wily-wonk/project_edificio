<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HistorialPago extends Model
{
    protected $table = 'historial_pagos';
    protected $primaryKey = 'id_historial_pago';

    protected $fillable = [
        'fecha',
        'monto',
        'estado',
        'retraso_dias',
        'id_pago',
    ];

    // Relación inversa: pertenece a un pago
    public function pago()
    {
        return $this->belongsTo(Pago::class, 'id_pago', 'id_pago');
    }
}
