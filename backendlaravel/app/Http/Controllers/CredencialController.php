<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Credencial;
use Illuminate\Http\Request;

class CredencialController extends Controller
{
    // Listar todas las credenciales con persona
    public function index()
    {
        return Credencial::with('persona')->get();
    }

    // Crear nueva credencial
    public function store(Request $request)
    {
        $validated = $request->validate([
            'estado' => 'required|string|max:50',
            'tipo_acceso' => 'required|string|max:50',
            'nivel_acceso' => 'required|integer|min:0',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        return Credencial::create($validated);
    }

    // Mostrar credencial específica
    public function show($id)
    {
        return Credencial::with('persona')->findOrFail($id);
    }

    // Actualizar credencial
    public function update(Request $request, $id)
    {
        $credencial = Credencial::findOrFail($id);

        $validated = $request->validate([
            'estado' => 'required|string|max:50',
            'tipo_acceso' => 'required|string|max:50',
            'nivel_acceso' => 'required|integer|min:0',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $credencial->update($validated);

        return $credencial;
    }

    // Eliminar credencial
    public function destroy($id)
    {
        $credencial = Credencial::findOrFail($id);
        $credencial->delete();

        return response()->json(['message' => 'Credencial eliminada correctamente']);
    }
}
