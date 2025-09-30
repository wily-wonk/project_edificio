<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\TipoDispositivo;
use Illuminate\Http\Request;

class TipoDispositivoController extends Controller
{
    public function index()
    {
        return TipoDispositivo::with('dispositivos')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo' => 'required|string|max:100|unique:tipos_dispositivo,tipo',
        ]);

        return TipoDispositivo::create($validated);
    }

    public function show($id)
    {
        return TipoDispositivo::with('dispositivos')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $tipo = TipoDispositivo::findOrFail($id);

        $validated = $request->validate([
            'tipo' => 'required|string|max:100|unique:tipos_dispositivo,tipo,' . $id . ',id_tipo',
        ]);

        $tipo->update($validated);
        return $tipo;
    }

    public function destroy($id)
    {
        $tipo = TipoDispositivo::findOrFail($id);
        $tipo->delete();

        return response()->json(['message' => 'Tipo de dispositivo eliminado correctamente']);
    }
}
