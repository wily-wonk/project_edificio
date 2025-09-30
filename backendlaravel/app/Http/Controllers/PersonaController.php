<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Persona;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PersonaController extends Controller
{
    public function index()
    {
        return response()->json(Persona::all(), 200);
    }

    public function show($id)
    {
        $persona = Persona::find($id);
        if (!$persona) {
            return response()->json(['message' => 'Persona no encontrada'], 404);
        }
        return response()->json($persona, 200);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombres'   => 'required|string|max:100',
            'apellidos' => 'required|string|max:100',
            'fecha_nac' => 'nullable|date',
            'correo'    => 'required|email|unique:personas,correo',
            'telefono'  => 'nullable|string|max:20',
            'foto_url'  => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $persona = Persona::create($request->all());
        return response()->json($persona, 201);
    }

    public function update(Request $request, $id)
    {
        $persona = Persona::find($id);
        if (!$persona) {
            return response()->json(['message' => 'Persona no encontrada'], 404);
        }

        $validator = Validator::make($request->all(), [
            'nombres'   => 'required|string|max:100',
            'apellidos' => 'required|string|max:100',
            'fecha_nac' => 'nullable|date',
            'correo'    => 'required|email|unique:personas,correo,' . $id . ',id_persona',
            'telefono'  => 'nullable|string|max:20',
            'foto_url'  => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $persona->update($request->all());
        return response()->json($persona, 200);
    }

    public function destroy($id)
    {
        $persona = Persona::find($id);
        if (!$persona) {
            return response()->json(['message' => 'Persona no encontrada'], 404);
        }

        $persona->delete();
        return response()->json(['message' => 'Persona eliminada correctamente'], 200);
    }
}
