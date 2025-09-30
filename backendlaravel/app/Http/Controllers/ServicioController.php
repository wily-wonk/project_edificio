<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Servicio;
use Illuminate\Http\Request;

class ServicioController extends Controller
{
    public function index()
    {
        return Servicio::with('departamento')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'costo_mensual' => 'required|numeric',
            'costo_fijo_mensual' => 'required|numeric',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
        ]);

        return Servicio::create($validated);
    }

    public function show($id)
    {
        return Servicio::with('departamento')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $servicio = Servicio::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'costo_mensual' => 'required|numeric',
            'costo_fijo_mensual' => 'required|numeric',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
        ]);

        $servicio->update($validated);

        return $servicio;
    }

    public function destroy($id)
    {
        $servicio = Servicio::findOrFail($id);
        $servicio->delete();

        return response()->json(['message' => 'Servicio eliminado correctamente']);
    }
}
