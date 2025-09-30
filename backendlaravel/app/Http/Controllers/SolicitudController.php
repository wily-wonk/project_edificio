<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Solicitud;
use Illuminate\Http\Request;

class SolicitudController extends Controller
{
    public function index()
    {
        return Solicitud::with(['residente', 'departamento'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tipo' => 'required|string',
            'descripcion' => 'required|string',
            'prioridad' => 'required|string',
            'estado' => 'required|string',
            'id_residente' => 'required|exists:residentes,id',
            'id_departamento' => 'required|exists:departamentos,id',
        ]);

        return Solicitud::create($validated);
    }

    public function show($id)
    {
        return Solicitud::with(['residente', 'departamento'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $solicitud = Solicitud::findOrFail($id);

        $validated = $request->validate([
            'tipo' => 'required|string',
            'descripcion' => 'required|string',
            'prioridad' => 'required|string',
            'estado' => 'required|string',
            'id_residente' => 'required|exists:residentes,id',
            'id_departamento' => 'required|exists:departamentos,id',
        ]);

        $solicitud->update($validated);

        return $solicitud;
    }

    public function destroy($id)
    {
        $solicitud = Solicitud::findOrFail($id);
        $solicitud->delete();

        return response()->json(['message' => 'Solicitud eliminada correctamente']);
    }
}
