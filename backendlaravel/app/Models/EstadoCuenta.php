<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EstadoCuenta extends Model
{
    protected $table = 'estados_cuenta';

    protected $primaryKey = 'id_estado';

    protected $fillable = [
        'id_residente',
        'id_departamento',
        'periodo',
        'saldo_anterior',
        'cargos_mes',
        'pagos_mes',
        'saldo_actual',
        'fecha_generacion',
        'observaciones'
    ];

    protected $casts = [
        'saldo_anterior' => 'decimal:2',
        'cargos_mes' => 'decimal:2',
        'pagos_mes' => 'decimal:2',
        'saldo_actual' => 'decimal:2',
        'fecha_generacion' => 'datetime'
    ];

    // Relationships
    public function residente()
    {
        return $this->belongsTo(Residente::class, 'id_residente', 'id_residente');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento', 'id_departamento');
    }
}
