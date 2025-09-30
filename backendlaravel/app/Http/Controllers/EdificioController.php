<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Edificio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EdificioController extends Controller
{
    public function index()
    {
        return response()->json(Edificio::all(), 200);
    }

    public function show($id)
    {
        $edificio = Edificio::find($id);
        if (!$edificio) {
            return response()->json(['message' => 'Edificio no encontrado'], 404);
        }
        return response()->json($edificio, 200);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre'    => 'required|string|max:150',
            'ubicacion' => 'required|string|max:255',
            'nro_pisos' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $edificio = Edificio::create($request->all());
        return response()->json($edificio, 201);
    }

    public function update(Request $request, $id)
    {
        $edificio = Edificio::find($id);
        if (!$edificio) {
            return response()->json(['message' => 'Edificio no encontrado'], 404);
        }

        $validator = Validator::make($request->all(), [
            'nombre'    => 'required|string|max:150',
            'ubicacion' => 'required|string|max:255',
            'nro_pisos' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $edificio->update($request->all());
        return response()->json($edificio, 200);
    }

    public function destroy($id)
    {
        $edificio = Edificio::find($id);
        if (!$edificio) {
            return response()->json(['message' => 'Edificio no encontrado'], 404);
        }

        $edificio->delete();
        return response()->json(['message' => 'Edificio eliminado correctamente'], 200);
    }
}
