<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\ConsentimientoDigital;
use Illuminate\Http\Request;

class ConsentimientoDigitalController extends Controller
{
    // Listar todos los consentimientos digitales con persona
    public function index()
    {
        return ConsentimientoDigital::with('persona')->get();
    }

    // Crear nuevo consentimiento
    public function store(Request $request)
    {
        $validated = $request->validate([
            'finalidad' => 'required|string|max:255',
            'fecha' => 'required|date',
            'revocado' => 'sometimes|boolean',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        return ConsentimientoDigital::create($validated);
    }

    // Mostrar consentimiento específico
    public function show($id)
    {
        return ConsentimientoDigital::with('persona')->findOrFail($id);
    }

    // Actualizar consentimiento
    public function update(Request $request, $id)
    {
        $consentimiento = ConsentimientoDigital::findOrFail($id);

        $validated = $request->validate([
            'finalidad' => 'required|string|max:255',
            'fecha' => 'required|date',
            'revocado' => 'sometimes|boolean',
            'id_persona' => 'required|exists:personas,id_persona',
        ]);

        $consentimiento->update($validated);

        return $consentimiento;
    }

    // Eliminar consentimiento
    public function destroy($id)
    {
        $consentimiento = ConsentimientoDigital::findOrFail($id);
        $consentimiento->delete();

        return response()->json(['message' => 'Consentimiento digital eliminado correctamente']);
    }
}
