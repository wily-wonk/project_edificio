<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SensorIOT extends Model
{
    protected $table = 'sensor_iot';
    protected $primaryKey = 'id_sensor';

    protected $fillable = [
        'tipo',
        'ubicacion',
        'marca',
        'modelo',
    ];

    // Relación: un sensor puede tener muchas lecturas
    public function lecturas()
    {
        return $this->hasMany(LecturaSensor::class, 'id_sensor', 'id_sensor');
    }
}
