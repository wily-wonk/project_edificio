<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Nomina extends Model
{
    protected $table = 'nominas';
    protected $primaryKey = 'id_nomina';

    protected $fillable = [
        'id_empleado',
        'salario_base',
        'bono',
        'descuento',
        'total',
        'fecha_pago',
    ];

    // Relación inversa: una nómina pertenece a un empleado
    public function empleado()
    {
        return $this->belongsTo(Empleado::class, 'id_empleado', 'id_empleado');
    }
}
