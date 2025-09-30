<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Departamento extends Model
{
    protected $table = 'departamentos';
    protected $primaryKey = 'id_departamento';

    protected $fillable = [
        'nro_piso',
        'nro_depa',
        'habitaciones',
        'estado',
        'metros2',
        'id_edificio',
        'id_contrato',
    ];

    public function edificio()
    {
        return $this->belongsTo(Edificio::class, 'id_edificio');
    }

    public function contrato()
    {
        return $this->belongsTo(Contrato::class, 'id_contrato');
    }

    public function solicitudes()
    {
        return $this->hasMany(Solicitud::class, 'id_departamento');
    }

    public function servicios()
    {
        return $this->hasMany(Servicio::class, 'id_departamento');
    }

    public function residentes()
    {
        return $this->hasMany(Residente::class, 'id_departamento', 'id_departamento');
    }

    public function consumos()
    {
        return $this->hasMany(Consumo::class, 'id_departamento', 'id_departamento');
    }

    public function pagos()
    {
        return $this->hasMany(Pago::class, 'id_departamento', 'id_departamento');
    }

    public function lecturasSensores()
    {
        return $this->hasMany(LecturaSensor::class, 'id_departamento', 'id_departamento');
    }
}
