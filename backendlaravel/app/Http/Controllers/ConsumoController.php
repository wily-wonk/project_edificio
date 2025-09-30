<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Consumo;
use Illuminate\Http\Request;

class ConsumoController extends Controller
{
    public function index()
    {
        return Consumo::with(['servicio', 'departamento'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'periodo_ini'       => 'required|date',
            'periodo_fin'       => 'required|date|after_or_equal:periodo_ini',
            'lectura_inicial'   => 'required|numeric',
            'lectura_final'     => 'required|numeric|gte:lectura_inicial',
            'consumo_calculado' => 'required|numeric',
            'costo_total'       => 'required|numeric',
            'id_servicio'       => 'required|exists:servicios,id_servicio',
            'id_departamento'   => 'required|exists:departamentos,id_departamento',
        ]);

        return Consumo::create($validated);
    }

    public function show($id)
    {
        return Consumo::with(['servicio', 'departamento'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $consumo = Consumo::findOrFail($id);

        $validated = $request->validate([
            'periodo_ini'       => 'required|date',
            'periodo_fin'       => 'required|date|after_or_equal:periodo_ini',
            'lectura_inicial'   => 'required|numeric',
            'lectura_final'     => 'required|numeric|gte:lectura_inicial',
            'consumo_calculado' => 'required|numeric',
            'costo_total'       => 'required|numeric',
            'id_servicio'       => 'required|exists:servicios,id_servicio',
            'id_departamento'   => 'required|exists:departamentos,id_departamento',
        ]);

        $consumo->update($validated);

        return $consumo;
    }

    public function destroy($id)
    {
        $consumo = Consumo::findOrFail($id);
        $consumo->delete();

        return response()->json(['message' => 'Consumo eliminado correctamente']);
    }
}
