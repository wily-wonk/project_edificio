<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\HistorialConsumo;
use Illuminate\Http\Request;

class HistorialConsumoController extends Controller
{
    // Listar todos los historiales de consumo
    public function index()
    {
        return HistorialConsumo::with('consumo')->get();
    }

    // Crear historial de consumo
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fecha' => 'required|date',
            'valor' => 'required|numeric',
            'alerta_generada' => 'sometimes|boolean',
            'id_consumo' => 'required|exists:consumos,id_consumo',
        ]);

        return HistorialConsumo::create($validated);
    }

    // Mostrar historial específico
    public function show($id)
    {
        return HistorialConsumo::with('consumo')->findOrFail($id);
    }

    // Actualizar historial de consumo
    public function update(Request $request, $id)
    {
        $historial = HistorialConsumo::findOrFail($id);

        $validated = $request->validate([
            'fecha' => 'required|date',
            'valor' => 'required|numeric',
            'alerta_generada' => 'sometimes|boolean',
            'id_consumo' => 'required|exists:consumos,id_consumo',
        ]);

        $historial->update($validated);

        return $historial;
    }

    // Eliminar historial de consumo
    public function destroy($id)
    {
        $historial = HistorialConsumo::findOrFail($id);
        $historial->delete();

        return response()->json(['message' => 'Historial de consumo eliminado correctamente']);
    }
}
