<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\HistorialPago;
use App\Models\Pago;
use Illuminate\Http\Request;

class HistorialPagosController extends Controller
{
    // Listar todos los historiales de pagos
    public function index()
    {
        return HistorialPago::with('pago')->get();
    }

    // Crear un historial de pago
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fecha' => 'required|date',
            'monto' => 'required|numeric',
            'estado' => 'required|string|max:50',
            'retraso_dias' => 'sometimes|integer',
            'id_pago' => 'required|exists:pagos,id_pago',
        ]);

        return HistorialPago::create($validated);
    }

    // Mostrar historial específico
    public function show($id)
    {
        return HistorialPago::with('pago')->findOrFail($id);
    }

    // Actualizar historial de pago
    public function update(Request $request, $id)
    {
        $historial = HistorialPago::findOrFail($id);

        $validated = $request->validate([
            'fecha' => 'required|date',
            'monto' => 'required|numeric',
            'estado' => 'required|string|max:50',
            'retraso_dias' => 'sometimes|integer',
            'id_pago' => 'required|exists:pagos,id_pago',
        ]);

        $historial->update($validated);

        return $historial;
    }

    // Eliminar historial
    public function destroy($id)
    {
        $historial = HistorialPago::findOrFail($id);
        $historial->delete();

        return response()->json(['message' => 'Historial de pago eliminado correctamente']);
    }
}
