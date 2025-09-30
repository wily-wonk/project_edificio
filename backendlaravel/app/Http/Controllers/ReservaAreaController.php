<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\ReservaArea;
use Illuminate\Http\Request;

class ReservaAreaController extends Controller
{
    // Listar todas las reservas con área y residente
    public function index()
    {
        return ReservaArea::with(['areaComun', 'residente'])->get();
    }

    // Crear nueva reserva
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fecha_ini' => 'required|date',
            'fecha_fin' => 'required|date|after_or_equal:fecha_ini',
            'estado' => 'required|string|max:50',
            'costo_total' => 'required|numeric|min:0',
            'id_area_comun' => 'required|exists:areas_comunes,id_area_comun',
            'id_residente' => 'required|exists:residentes,id_residente',
        ]);

        return ReservaArea::create($validated);
    }

    // Mostrar reserva específica
    public function show($id)
    {
        return ReservaArea::with(['areaComun', 'residente'])->findOrFail($id);
    }

    // Actualizar reserva
    public function update(Request $request, $id)
    {
        $reserva = ReservaArea::findOrFail($id);

        $validated = $request->validate([
            'fecha_ini' => 'required|date',
            'fecha_fin' => 'required|date|after_or_equal:fecha_ini',
            'estado' => 'required|string|max:50',
            'costo_total' => 'required|numeric|min:0',
            'id_area_comun' => 'required|exists:areas_comunes,id_area_comun',
            'id_residente' => 'required|exists:residentes,id_residente',
        ]);

        $reserva->update($validated);

        return $reserva;
    }

    // Eliminar reserva
    public function destroy($id)
    {
        $reserva = ReservaArea::findOrFail($id);
        $reserva->delete();

        return response()->json(['message' => 'Reserva eliminada correctamente']);
    }
}
