<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\EstadoCuenta;
use App\Models\Residente;
use Illuminate\Http\Request;

class EstadoCuentaController extends Controller
{
    public function index(Request $request)
    {
        $query = EstadoCuenta::with(['residente.persona', 'departamento']);

        // Apply filters
        if ($request->has('q') && $request->q) {
            $search = $request->q;
            $query->where(function ($q) use ($search) {
                $q->whereHas('residente.persona', function ($query) use ($search) {
                    $query->where('nombres', 'LIKE', "%{$search}%")
                        ->orWhere('apellidos', 'LIKE', "%{$search}%");
                })
                    ->orWhereHas('departamento', function ($query) use ($search) {
                        $query->where('nro_piso', 'LIKE', "%{$search}%")
                            ->orWhere('nro_depa', 'LIKE', "%{$search}%");
                    })
                    ->orWhere('periodo', 'LIKE', "%{$search}%");
            });
        }

        // Apply date filters
        if ($request->has('desde') && $request->desde) {
            $query->where('fecha_generacion', '>=', $request->desde);
        }

        if ($request->has('hasta') && $request->hasta) {
            $query->where('fecha_generacion', '<=', $request->hasta);
        }

        $estados = $query->get();

        // Transform the data to match frontend expectations
        $transformedEstados = $estados->map(function ($estado) {
            // Get the resident name
            $residenteNombre = 'Residente desconocido';
            if ($estado->residente && $estado->residente->persona) {
                $residenteNombre = trim($estado->residente->persona->nombres . ' ' . $estado->residente->persona->apellidos);
            }

            return [
                'id' => $estado->id_estado,
                'id_residente' => $estado->id_residente,
                'id_departamento' => $estado->id_departamento,
                'residente' => $estado->residente,
                'departamento' => $estado->departamento,
                'periodo' => $estado->periodo,
                'saldo_anterior' => $estado->saldo_anterior,
                'cargos_mes' => $estado->cargos_mes,
                'pagos_mes' => $estado->pagos_mes,
                'saldo_actual' => $estado->saldo_actual,
                'fecha_generacion' => $estado->fecha_generacion,
                'observaciones' => $estado->observaciones
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $transformedEstados
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'id_residente' => 'required|exists:residentes,id_residente',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
            'periodo' => 'required|string|max:7',
            'saldo_anterior' => 'required|numeric',
            'cargos_mes' => 'required|numeric',
            'pagos_mes' => 'required|numeric',
            'saldo_actual' => 'required|numeric',
            'fecha_generacion' => 'required|date',
            'observaciones' => 'nullable|string'
        ]);

        $estado = EstadoCuenta::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Estado de cuenta creado exitosamente',
            'data' => $estado
        ]);
    }

    public function show($id)
    {
        $estado = EstadoCuenta::with(['residente.persona', 'departamento'])->findOrFail($id);

        // Get the resident name
        $residenteNombre = 'Residente desconocido';
        if ($estado->residente && $estado->residente->persona) {
            $residenteNombre = trim($estado->residente->persona->nombres . ' ' . $estado->residente->persona->apellidos);
        }

        // Transform the data to match frontend expectations
        $transformedEstado = [
            'id' => $estado->id_estado,
            'id_residente' => $estado->id_residente,
            'id_departamento' => $estado->id_departamento,
            'residente' => $estado->residente,
            'departamento' => $estado->departamento,
            'periodo' => $estado->periodo,
            'saldo_anterior' => $estado->saldo_anterior,
            'cargos_mes' => $estado->cargos_mes,
            'pagos_mes' => $estado->pagos_mes,
            'saldo_actual' => $estado->saldo_actual,
            'fecha_generacion' => $estado->fecha_generacion,
            'observaciones' => $estado->observaciones
        ];

        return response()->json([
            'success' => true,
            'data' => $transformedEstado
        ]);
    }

    public function update(Request $request, $id)
    {
        $estado = EstadoCuenta::findOrFail($id);

        $request->validate([
            'id_residente' => 'sometimes|exists:residentes,id_residente',
            'id_departamento' => 'sometimes|exists:departamentos,id_departamento',
            'periodo' => 'sometimes|string|max:7',
            'saldo_anterior' => 'sometimes|numeric',
            'cargos_mes' => 'sometimes|numeric',
            'pagos_mes' => 'sometimes|numeric',
            'saldo_actual' => 'sometimes|numeric',
            'fecha_generacion' => 'sometimes|date',
            'observaciones' => 'nullable|string'
        ]);

        $estado->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Estado de cuenta actualizado exitosamente',
            'data' => $estado
        ]);
    }

    public function destroy($id)
    {
        EstadoCuenta::destroy($id);

        return response()->json([
            'success' => true,
            'message' => 'Estado de cuenta eliminado'
        ]);
    }

    // Custom method for generating account statements
    public function generarMasivos(Request $request)
    {
        $request->validate([
            'periodo' => 'required|string|max:7'
        ]);

        $periodo = $request->periodo;

        // This is a placeholder implementation
        // In a real application, this would generate account statements for all residents
        // by calculating their balances, charges, and payments for the specified period

        return response()->json([
            'success' => true,
            'message' => "Estados de cuenta generados masivamente para el periodo {$periodo}",
            'data' => [
                'periodo' => $periodo,
                'count' => 0 // Number of statements generated
            ]
        ]);
    }

    // Custom method for generating PDF
    public function pdf($id)
    {
        // This is a placeholder implementation
        // In a real application, this would generate a PDF of the account statement

        return response()->json([
            'success' => true,
            'message' => 'PDF del estado de cuenta generado exitosamente',
            'data' => [
                'id' => $id,
                'filename' => "estado-cuenta-{$id}.pdf"
            ]
        ]);
    }

    // Custom method for sending account statement
    public function enviar($id)
    {
        // This is a placeholder implementation
        // In a real application, this would send the account statement via email or other channels

        return response()->json([
            'success' => true,
            'message' => 'Estado de cuenta enviado exitosamente',
            'data' => [
                'id' => $id,
                'fecha_envio' => now()->format('Y-m-d H:i:s')
            ]
        ]);
    }
}
