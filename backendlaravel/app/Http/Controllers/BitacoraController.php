<?php

namespace App\Http\Controllers;

use App\Models\Bitacora;
use Illuminate\Http\Request;

class BitacoraController extends Controller
{
    // Listar registros de bitácora
    public function index()
    {
        return response()->json(Bitacora::all(), 200);
    }

    // Crear registro en bitácora
    public function store(Request $request)
    {
        $validated = $request->validate([
            'descripcion' => 'required|string',
            'accion' => 'required|string|max:100',
            'fecha' => 'required|date',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $bitacora = Bitacora::create($validated);

        return response()->json($bitacora, 201);
    }

    // Mostrar registro específico
    public function show($id)
    {
        $bitacora = Bitacora::find($id);

        if (!$bitacora) {
            return response()->json(['message' => 'Registro de bitácora no encontrado'], 404);
        }

        return response()->json($bitacora, 200);
    }

    // Actualizar registro
    public function update(Request $request, $id)
    {
        $bitacora = Bitacora::find($id);

        if (!$bitacora) {
            return response()->json(['message' => 'Registro de bitácora no encontrado'], 404);
        }

        $validated = $request->validate([
            'descripcion' => 'sometimes|string',
            'accion' => 'sometimes|string|max:100',
            'fecha' => 'sometimes|date',
            'id_persona' => 'sometimes|exists:personas,id_persona',
        ]);

        $bitacora->update($validated);

        return response()->json($bitacora, 200);
    }

    // Eliminar registro
    public function destroy($id)
    {
        $bitacora = Bitacora::find($id);

        if (!$bitacora) {
            return response()->json(['message' => 'Registro de bitácora no encontrado'], 404);
        }

        $bitacora->delete();

        return response()->json(['message' => 'Registro de bitácora eliminado correctamente'], 200);
    }
}
