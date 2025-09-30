<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\LecturaSensor;
use Illuminate\Http\Request;

class LecturaSensorController extends Controller
{
    // Listar todas las lecturas
    public function index()
    {
        return LecturaSensor::with(['sensor', 'departamento'])->get();
    }

    // Crear lectura
    public function store(Request $request)
    {
        $validated = $request->validate([
            'valor' => 'required|numeric',
            'fecha_hora' => 'required|date',
            'id_sensor' => 'required|exists:sensor_iot,id_sensor',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
        ]);

        return LecturaSensor::create($validated);
    }

    // Mostrar lectura específica
    public function show($id)
    {
        return LecturaSensor::with(['sensor', 'departamento'])->findOrFail($id);
    }

    // Actualizar lectura
    public function update(Request $request, $id)
    {
        $lectura = LecturaSensor::findOrFail($id);

        $validated = $request->validate([
            'valor' => 'required|numeric',
            'fecha_hora' => 'required|date',
            'id_sensor' => 'required|exists:sensor_iot,id_sensor',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
        ]);

        $lectura->update($validated);

        return $lectura;
    }

    // Eliminar lectura
    public function destroy($id)
    {
        $lectura = LecturaSensor::findOrFail($id);
        $lectura->delete();

        return response()->json(['message' => 'Lectura eliminada correctamente']);
    }
}
