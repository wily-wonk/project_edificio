<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AreaComun;
use Illuminate\Http\Request;

class AreaComunController extends Controller
{
    public function index()
    {
        return AreaComun::with('edificio', 'reservas')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'ubicacion' => 'nullable|string|max:150',
            'descripcion' => 'nullable|string',
            'costo_hora' => 'required|numeric|min:0',
            'id_edificio' => 'required|exists:edificios,id_edificio',
        ]);

        return AreaComun::create($validated);
    }

    public function show($id)
    {
        return AreaComun::with('edificio', 'reservas')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $area = AreaComun::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'ubicacion' => 'nullable|string|max:150',
            'descripcion' => 'nullable|string',
            'costo_hora' => 'required|numeric|min:0',
            'id_edificio' => 'required|exists:edificios,id_edificio',
        ]);

        $area->update($validated);
        return $area;
    }

    public function destroy($id)
    {
        $area = AreaComun::findOrFail($id);
        $area->delete();

        return response()->json(['message' => 'Área común eliminada correctamente']);
    }
}
