<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LecturaSensor extends Model
{
    protected $table = 'lectura_sensor';
    protected $primaryKey = 'id_lectura';

    protected $fillable = [
        'valor',
        'fecha_hora',
        'id_sensor',
        'id_departamento',
    ];

    // Relación inversa: pertenece a un sensor
    public function sensor()
    {
        return $this->belongsTo(SensorIOT::class, 'id_sensor', 'id_sensor');
    }

    // Relación inversa: pertenece a un departamento
    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento', 'id_departamento');
    }
}
