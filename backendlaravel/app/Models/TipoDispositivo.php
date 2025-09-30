<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TipoDispositivo extends Model
{
    use HasFactory;

    protected $table = 'tipos_dispositivo';
    protected $primaryKey = 'id_tipo';

    protected $fillable = [
        'tipo',
    ];

    // 🔹 Relación con dispositivos
    public function dispositivos()
    {
        return $this->hasMany(Dispositivo::class, 'id_tipo', 'id_tipo');
    }
}
