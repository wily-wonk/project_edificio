<?php

namespace App\Http\Controllers;

use App\Models\Empleado;
use App\Models\Persona;
use App\Models\Solicitud;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EmpleadoController extends Controller
{
    public function index()
    {
        return response()->json(Empleado::with(['persona', 'solicitud'])->get());
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'cargo' => 'required|string|max:100',
            'turno' => 'required|string|max:50',
            'sueldo' => 'required|numeric|min:0',
            'id_persona' => 'required|exists:personas,id_persona',
            'id_solicitud' => 'nullable|exists:solicitudes,id_solicitud',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $empleado = Empleado::create($request->all());
        return response()->json($empleado, 201);
    }

    public function show($id)
    {
        $empleado = Empleado::with(['persona', 'solicitud'])->find($id);
        if (!$empleado) {
            return response()->json(['message' => 'Empleado no encontrado'], 404);
        }
        return response()->json($empleado, 200);
    }

    public function update(Request $request, $id)
    {
        $empleado = Empleado::find($id);
        if (!$empleado) {
            return response()->json(['message' => 'Empleado no encontrado'], 404);
        }

        $validator = Validator::make($request->all(), [
            'cargo' => 'sometimes|required|string|max:100',
            'turno' => 'sometimes|required|string|max:50',
            'sueldo' => 'sometimes|required|numeric|min:0',
            'id_persona' => 'sometimes|required|exists:personas,id_persona',
            'id_solicitud' => 'nullable|exists:solicitudes,id_solicitud',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $empleado->update($request->all());
        return response()->json($empleado, 200);
    }

    public function destroy($id)
    {
        $empleado = Empleado::find($id);
        if (!$empleado) {
            return response()->json(['message' => 'Empleado no encontrado'], 404);
        }

        $empleado->delete();
        return response()->json(['message' => 'Empleado eliminado correctamente'], 200);
    }
}
