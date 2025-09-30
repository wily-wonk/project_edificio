<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Factura extends Model
{
    protected $table = 'facturas';
    protected $primaryKey = 'id_factura';

    protected $fillable = [
        'fecha_emision',
        'monto_total',
        'id_residente',
        'id_consumo',
        'id_pago',
    ];

    // Una factura pertenece a un residente
    public function residente()
    {
        return $this->belongsTo(Residente::class, 'id_residente', 'id_residente');
    }

    // Una factura pertenece a un consumo
    public function consumo()
    {
        return $this->belongsTo(Consumo::class, 'id_consumo', 'id_consumo');
    }

    // Una factura pertenece a un pago
    public function pago()
    {
        return $this->belongsTo(Pago::class, 'id_pago', 'id_pago');
    }
}
