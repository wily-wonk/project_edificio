<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EventoSeguridad extends Model
{
    use HasFactory;

    protected $table = 'eventos_seguridad';
    protected $primaryKey = 'id_eve_seg';

    protected $fillable = [
        'tipo',
        'fecha_hora',
        'resultado',
        'nivel_riesgo',
        'evidencia_url',
        'metodo_autenticacion',
        'id_dispositivo',
    ];

    // Relación con Dispositivo
    public function dispositivo()
    {
        return $this->belongsTo(Dispositivo::class, 'id_dispositivo', 'id_dispositivo');
    }

    public function notificaciones()
    {
        return $this->hasMany(Notificacion::class, 'id_eve_seg', 'id_eve_seg');
    }
}
