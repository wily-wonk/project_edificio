<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Dispositivo;
use Illuminate\Http\Request;

class DispositivoController extends Controller
{
    public function index()
    {
        return Dispositivo::with(['persona', 'tipo', 'eventosSeguridad'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo'       => 'required|string|max:100',
            'marca'      => 'nullable|string|max:100',
            'modelo'     => 'nullable|string|max:100',
            'ubicacion'  => 'nullable|string|max:150',
            'estado'     => 'nullable|string|max:50',
            'fecha'      => 'nullable|date',
            'hora'       => 'nullable|date_format:H:i',
            'id_persona' => 'required|exists:personas,id_persona',
            'id_tipo'    => 'required|exists:tipos_dispositivo,id_tipo',
        ]);

        return Dispositivo::create($validated);
    }

    public function show($id)
    {
        return Dispositivo::with(['persona', 'tipo', 'eventosSeguridad'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $dispositivo = Dispositivo::findOrFail($id);

        $validated = $request->validate([
            'tipo'       => 'required|string|max:100',
            'marca'      => 'nullable|string|max:100',
            'modelo'     => 'nullable|string|max:100',
            'ubicacion'  => 'nullable|string|max:150',
            'estado'     => 'nullable|string|max:50',
            'fecha'      => 'nullable|date',
            'hora'       => 'nullable|date_format:H:i',
            'id_persona' => 'required|exists:personas,id_persona',
            'id_tipo'    => 'required|exists:tipos_dispositivo,id_tipo',
        ]);

        $dispositivo->update($validated);
        return $dispositivo;
    }

    public function destroy($id)
    {
        $dispositivo = Dispositivo::findOrFail($id);
        $dispositivo->delete();

        return response()->json(['message' => 'Dispositivo eliminado correctamente']);
    }
}
