<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\EventoSeguridad;
use Illuminate\Http\Request;

class EventoSeguridadController extends Controller
{
    public function index()
    {
        return EventoSeguridad::with('dispositivo')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo'                => 'required|string|max:100',
            'fecha_hora'          => 'required|date',
            'resultado'           => 'nullable|string|max:100',
            'nivel_riesgo'        => 'required|string|max:50',
            'evidencia_url'       => 'nullable|string',
            'metodo_autenticacion' => 'nullable|string|max:100',
            'id_dispositivo'      => 'required|exists:dispositivos,id_dispositivo',
        ]);

        return EventoSeguridad::create($validated);
    }

    public function show($id)
    {
        return EventoSeguridad::with('dispositivo')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $evento = EventoSeguridad::findOrFail($id);

        $validated = $request->validate([
            'tipo'                => 'required|string|max:100',
            'fecha_hora'          => 'required|date',
            'resultado'           => 'nullable|string|max:100',
            'nivel_riesgo'        => 'required|string|max:50',
            'evidencia_url'       => 'nullable|string',
            'metodo_autenticacion' => 'nullable|string|max:100',
            'id_dispositivo'      => 'required|exists:dispositivos,id_dispositivo',
        ]);

        $evento->update($validated);
        return $evento;
    }

    public function destroy($id)
    {
        $evento = EventoSeguridad::findOrFail($id);
        $evento->delete();

        return response()->json(['message' => 'Evento de seguridad eliminado correctamente']);
    }
}
