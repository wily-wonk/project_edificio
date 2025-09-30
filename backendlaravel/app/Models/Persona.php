<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    protected $table = 'personas';
    protected $primaryKey = 'id_persona';

    protected $fillable = [
        'nombres',
        'apellidos',
        'fecha_nac',
        'foto_url',
        'correo',
        'telefono',
    ];


    public function user()
    {
        return $this->hasOne(User::class, 'id_persona', 'id_persona');
    }


    public function bitacoras()
    {
        return $this->hasMany(Bitacora::class, 'id_persona', 'id_persona');
    }

    public function dispositivos()
    {
        return $this->hasMany(Dispositivo::class, 'id_persona', 'id_persona');
    }

    public function credenciales()
    {
        return $this->hasMany(Credencial::class, 'id_persona', 'id_persona');
    }

    public function datosBiometricos()
    {
        return $this->hasMany(DatoBiometrico::class, 'id_persona', 'id_persona');
    }

    public function autenticacionesMultifactor()
    {
        return $this->hasMany(AutenticacionMultifactor::class, 'id_persona', 'id_persona');
    }

    public function consentimientosDigitales()
    {
        return $this->hasMany(ConsentimientoDigital::class, 'id_persona', 'id_persona');
    }

    public function roles()
    {
        return $this->hasMany(Rol::class, 'id_persona', 'id_persona');
    }

    public function contratos()
    {
        return $this->hasMany(Contrato::class, 'id_persona', 'id_persona');
    }

    public function residentes()
    {
        return $this->hasMany(Residente::class, 'id_persona', 'id_persona');
    }

    public function empleados()
    {
        return $this->hasMany(Empleado::class, 'id_persona', 'id_persona');
    }
}
