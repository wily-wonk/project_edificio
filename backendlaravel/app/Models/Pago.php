<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pago extends Model
{
    protected $table = 'pagos';
    protected $primaryKey = 'id_pago';

    protected $fillable = [
        'concepto',
        'periodo_ini',
        'periodo_fin',
        'metodo',
        'costo_total',
        'id_servicio',
        'id_departamento',
        'id_reserva',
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

    public function reserva()
    {
        return $this->belongsTo(ReservaArea::class, 'id_reserva', 'id_reserva');
    }

    public function notificaciones()
    {
        return $this->hasMany(Notificacion::class, 'id_pago', 'id_pago');
    }

    public function facturas()
    {
        return $this->hasMany(Factura::class, 'id_pago', 'id_pago');
    }

    public function historialPagos()
    {
        return $this->hasMany(HistorialPago::class, 'id_pago', 'id_pago');
    }
}
