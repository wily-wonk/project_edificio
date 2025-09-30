<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notificacion extends Model
{
    protected $table = 'notificaciones';
    protected $primaryKey = 'id_notificacion';

    protected $fillable = [
        'titulo',
        'mensaje',
        'leida',
        'fecha_envio',
        'id_residente',
        'id_empleado',
        'id_pago',
        'id_eve_seg',
    ];

    // Relación con residente
    public function residente()
    {
        return $this->belongsTo(Residente::class, 'id_residente', 'id_residente');
    }

    // Relación con empleado
    public function empleado()
    {
        return $this->belongsTo(Empleado::class, 'id_empleado', 'id_empleado');
    }

    // Relación con pago
    public function pago()
    {
        return $this->belongsTo(Pago::class, 'id_pago', 'id_pago');
    }

    // Relación con evento de seguridad
    public function eventoSeguridad()
    {
        return $this->belongsTo(EventoSeguridad::class, 'id_eve_seg', 'id_eve_seg');
    }
}
