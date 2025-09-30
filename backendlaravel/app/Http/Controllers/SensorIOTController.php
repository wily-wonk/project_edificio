<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\SensorIOT;
use Illuminate\Http\Request;

class SensorIOTController extends Controller
{
    // Listar todos los sensores
    public function index()
    {
        return SensorIOT::with('lecturas')->get();
    }

    // Crear un sensor
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo' => 'required|string|max:100',
            'ubicacion' => 'required|string|max:255',
            'marca' => 'sometimes|string|max:100',
            'modelo' => 'sometimes|string|max:100',
        ]);

        return SensorIOT::create($validated);
    }

    // Mostrar sensor específico
    public function show($id)
    {
        return SensorIOT::with('lecturas')->findOrFail($id);
    }

    // Actualizar sensor
    public function update(Request $request, $id)
    {
        $sensor = SensorIOT::findOrFail($id);

        $validated = $request->validate([
            'tipo' => 'required|string|max:100',
            'ubicacion' => 'required|string|max:255',
            'marca' => 'sometimes|string|max:100',
            'modelo' => 'sometimes|string|max:100',
        ]);

        $sensor->update($validated);

        return $sensor;
    }

    // Eliminar sensor
    public function destroy($id)
    {
        $sensor = SensorIOT::findOrFail($id);
        $sensor->delete();

        return response()->json(['message' => 'Sensor IOT eliminado correctamente']);
    }
}
