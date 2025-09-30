<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Departamento;
use Illuminate\Http\Request;

class DepartamentoController extends Controller
{
    public function index()
    {
        return Departamento::with(['edificio', 'contrato'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nro_piso' => 'required|integer',
            'nro_depa' => 'required|string',
            'habitaciones' => 'required|integer',
            'estado' => 'required|string',
            'metros2' => 'required|numeric',
            'id_edificio' => 'required|exists:edificios,id',
            'id_contrato' => 'nullable|exists:contratos,id',
        ]);

        return Departamento::create($validated);
    }

    public function show($id)
    {
        return Departamento::with(['edificio', 'contrato'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $departamento = Departamento::findOrFail($id);

        $validated = $request->validate([
            'nro_piso' => 'required|integer',
            'nro_depa' => 'required|string',
            'habitaciones' => 'required|integer',
            'estado' => 'required|string',
            'metros2' => 'required|numeric',
            'id_edificio' => 'required|exists:edificios,id',
            'id_contrato' => 'nullable|exists:contratos,id',
        ]);

        $departamento->update($validated);

        return $departamento;
    }

    public function destroy($id)
    {
        $departamento = Departamento::findOrFail($id);
        $departamento->delete();

        return response()->json(['message' => 'Departamento eliminado correctamente']);
    }
}
