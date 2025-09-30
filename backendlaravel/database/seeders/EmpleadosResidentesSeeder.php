<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Empleado;
use App\Models\Residente;
use App\Models\Persona;
use App\Models\Departamento;
use App\Models\Solicitud;

class EmpleadosResidentesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all existing personas, departamentos, and solicitudes
        $personas = Persona::all();
        $departamentos = Departamento::all();
        $solicitudes = Solicitud::all();

        // Create sample empleados
        if ($personas->count() > 0 && $solicitudes->count() > 0) {
            Empleado::updateOrCreate(
                ['id_persona' => $personas[0]->id_persona],
                [
                    'cargo' => 'Administrador',
                    'turno' => 'Matutino',
                    'sueldo' => 2500.00,
                    'id_solicitud' => $solicitudes[0]->id_solicitud,
                ]
            );

            Empleado::updateOrCreate(
                ['id_persona' => $personas[1]->id_persona],
                [
                    'cargo' => 'Conserje',
                    'turno' => 'Vespertino',
                    'sueldo' => 1800.00,
                    'id_solicitud' => $solicitudes[1]->id_solicitud,
                ]
            );
        }

        // Create sample residentes
        if ($personas->count() > 0 && $departamentos->count() > 0) {
            Residente::updateOrCreate(
                ['id_persona' => $personas[0]->id_persona],
                [
                    'relacion_titular' => 'Titular',
                    'fecha_inicio_residencia' => '2023-01-01',
                    'es_encargado' => true,
                    'id_departamento' => $departamentos[0]->id_departamento,
                ]
            );

            Residente::updateOrCreate(
                ['id_persona' => $personas[1]->id_persona],
                [
                    'relacion_titular' => 'Familiar',
                    'fecha_inicio_residencia' => '2023-01-01',
                    'es_encargado' => false,
                    'id_departamento' => $departamentos[1]->id_departamento,
                ]
            );

            Residente::updateOrCreate(
                ['id_persona' => $personas[2]->id_persona],
                [
                    'relacion_titular' => 'Familiar',
                    'fecha_inicio_residencia' => '2023-01-01',
                    'es_encargado' => false,
                    'id_departamento' => $departamentos[2]->id_departamento,
                ]
            );
        }
    }
}
