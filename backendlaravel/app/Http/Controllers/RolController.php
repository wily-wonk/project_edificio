<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Rol;
use Illuminate\Http\Request;

class RolController extends Controller
{
    // Listar todos los roles
    public function index()
    {
        return Rol::with('persona')->get();
    }

    // Crear rol
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'descripcion' => 'nullable|string|max:255',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        return Rol::create($validated);
    }

    // Mostrar rol específico
    public function show($id)
    {
        return Rol::with('persona')->findOrFail($id);
    }

    // Actualizar rol
    public function update(Request $request, $id)
    {
        $rol = Rol::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'descripcion' => 'nullable|string|max:255',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $rol->update($validated);

        return $rol;
    }

    // Eliminar rol
    public function destroy($id)
    {
        $rol = Rol::findOrFail($id);
        $rol->delete();

        return response()->json(['message' => 'Rol eliminado correctamente']);
    }
}
