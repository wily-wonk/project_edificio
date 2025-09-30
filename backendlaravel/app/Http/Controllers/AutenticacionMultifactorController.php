<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AutenticacionMultifactor;
use Illuminate\Http\Request;

class AutenticacionMultifactorController extends Controller
{
    // Listar todos los registros
    public function index()
    {
        return AutenticacionMultifactor::with('persona')->get();
    }

    // Crear nuevo registro
    public function store(Request $request)
    {
        $validated = $request->validate([
            'metodo_1' => 'required|string|max:50',
            'metodo_2' => 'required|string|max:50',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        return AutenticacionMultifactor::create($validated);
    }

    // Mostrar registro específico
    public function show($id)
    {
        return AutenticacionMultifactor::with('persona')->findOrFail($id);
    }

    // Actualizar registro
    public function update(Request $request, $id)
    {
        $auth = AutenticacionMultifactor::findOrFail($id);

        $validated = $request->validate([
            'metodo_1' => 'required|string|max:50',
            'metodo_2' => 'required|string|max:50',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $auth->update($validated);

        return $auth;
    }

    // Eliminar registro
    public function destroy($id)
    {
        $auth = AutenticacionMultifactor::findOrFail($id);
        $auth->delete();

        return response()->json(['message' => 'Registro de autenticación multifactor eliminado correctamente']);
    }
}
