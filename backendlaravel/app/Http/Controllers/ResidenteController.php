<?php

namespace App\Http\Controllers;

use App\Models\Residente;
use App\Models\Persona;
use App\Models\Departamento;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class ResidenteController extends Controller
{
    public function index()
    {
        return response()->json(Residente::with(['persona', 'departamento'])->get());
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'relacion_titular' => 'required|string|max:100',
            'fecha_inicio_residencia' => 'required|date',
            'fecha_fin_residencia' => 'nullable|date',
            'es_encargado' => 'required|boolean',
            'id_persona' => 'required|exists:personas,id_persona',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $residente = Residente::create($request->all());
        return response()->json($residente, 201);
    }

    public function show($id)
    {
        $residente = Residente::with(['persona', 'departamento'])->find($id);
        if (!$residente) {
            return response()->json(['message' => 'Residente no encontrado'], 404);
        }
        return response()->json($residente, 200);
    }

    public function update(Request $request, $id)
    {
        $residente = Residente::find($id);
        if (!$residente) {
            return response()->json(['message' => 'Residente no encontrado'], 404);
        }

        $validator = Validator::make($request->all(), [
            'relacion_titular' => 'sometimes|required|string|max:100',
            'fecha_inicio_residencia' => 'sometimes|required|date',
            'fecha_fin_residencia' => 'nullable|date',
            'es_encargado' => 'sometimes|required|boolean',
            'id_persona' => 'sometimes|required|exists:personas,id_persona',
            'id_departamento' => 'sometimes|required|exists:departamentos,id_departamento',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $residente->update($request->all());
        return response()->json($residente, 200);
    }

    public function destroy($id)
    {
        $residente = Residente::find($id);
        if (!$residente) {
            return response()->json(['message' => 'Residente no encontrado'], 404);
        }

        $residente->delete();
        return response()->json(['message' => 'Residente eliminado correctamente'], 200);
    }
}
