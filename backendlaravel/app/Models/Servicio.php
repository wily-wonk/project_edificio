<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Servicio extends Model
{
    protected $table = 'servicios';
    protected $primaryKey = 'id_servicio';

    protected $fillable = [
        'nombre',
        'descripcion',
        'costo_mensual',
        'costo_fijo_mensual',
        'id_departamento',
    ];

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento');
    }

    public function consumos()
    {
        return $this->hasMany(Consumo::class, 'id_servicio', 'id_servicio');
    }

    public function pagos()
    {
        return $this->hasMany(Pago::class, 'id_servicio', 'id_servicio');
    }
}
