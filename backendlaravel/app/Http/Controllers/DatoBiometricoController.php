<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\DatoBiometrico;
use Illuminate\Http\Request;

class DatoBiometricoController extends Controller
{
    // Listar todos los datos biométricos con persona
    public function index()
    {
        return DatoBiometrico::with('persona')->get();
    }

    // Crear nuevo dato biométrico
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo' => 'required|string|max:50',
            'datos_cifrados' => 'required|string',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        return DatoBiometrico::create($validated);
    }

    // Mostrar dato biométrico específico
    public function show($id)
    {
        return DatoBiometrico::with('persona')->findOrFail($id);
    }

    // Actualizar dato biométrico
    public function update(Request $request, $id)
    {
        $dato = DatoBiometrico::findOrFail($id);

        $validated = $request->validate([
            'tipo' => 'required|string|max:50',
            'datos_cifrados' => 'required|string',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $dato->update($validated);

        return $dato;
    }

    // Eliminar dato biométrico
    public function destroy($id)
    {
        $dato = DatoBiometrico::findOrFail($id);
        $dato->delete();

        return response()->json(['message' => 'Dato biométrico eliminado correctamente']);
    }
}
