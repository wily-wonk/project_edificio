<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Dispositivo extends Model
{
    use HasFactory;

    protected $table = 'dispositivos';
    protected $primaryKey = 'id_dispositivo';

    protected $fillable = [
        'tipo',
        'marca',
        'modelo',
        'ubicacion',
        'estado',
        'fecha',
        'hora',
        'id_persona',
        'id_tipo',
    ];

    // 🔹 Relaciones
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }

    public function tipo()
    {
        return $this->belongsTo(TipoDispositivo::class, 'id_tipo', 'id_tipo');
    }

    public function eventosSeguridad()
    {
        return $this->hasMany(EventoSeguridad::class, 'id_dispositivo', 'id_dispositivo');
    }
}
