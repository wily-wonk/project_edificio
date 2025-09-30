<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Nomina;
use Illuminate\Http\Request;

class NominaController extends Controller
{
    // Listar todas las nóminas con su empleado
    public function index()
    {
        $nominas = Nomina::with('empleado.persona')->get();

        // Transform the data to match frontend expectations
        $transformedNominas = $nominas->map(function ($nomina) {
            $empleado = $nomina->empleado;
            $persona = $empleado ? $empleado->persona : null;

            return [
                'id' => $nomina->id_nomina,
                'empleado_nombre' => $persona ? $persona->nombres . ' ' . $persona->apellidos : 'Empleado',
                'cargo' => $empleado ? $empleado->cargo : 'Cargo',
                'sueldo_base' => $nomina->salario_base,
                'bonificaciones' => $nomina->bono,
                'descuentos' => $nomina->descuento,
                'total_neto' => $nomina->total,
                'estado' => 'pagado', // This should be determined by your business logic
                'metodo_pago' => 'Transferencia', // This should be dynamic
                // Add other fields as needed
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $transformedNominas
        ]);
    }

    // Crear una nueva nómina
    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_empleado' => 'required|exists:empleados,id_empleado',
            'salario_base' => 'required|numeric|min:0',
            'bono' => 'nullable|numeric|min:0',
            'descuento' => 'nullable|numeric|min:0',
            'total' => 'required|numeric|min:0',
            'fecha_pago' => 'required|date',
        ]);

        $nomina = Nomina::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Nómina registrada exitosamente',
            'data' => $nomina
        ]);
    }

    // Mostrar nómina específica
    public function show($id)
    {
        $nomina = Nomina::with('empleado.persona')->findOrFail($id);

        // Transform the data to match frontend expectations
        $empleado = $nomina->empleado;
        $persona = $empleado ? $empleado->persona : null;

        $transformedNomina = [
            'id' => $nomina->id_nomina,
            'empleado_nombre' => $persona ? $persona->nombres . ' ' . $persona->apellidos : 'Empleado',
            'cargo' => $empleado ? $empleado->cargo : 'Cargo',
            'sueldo_base' => $nomina->salario_base,
            'bonificaciones' => $nomina->bono,
            'descuentos' => $nomina->descuento,
            'total_neto' => $nomina->total,
            'estado' => 'pagado',
            'metodo_pago' => 'Transferencia',
        ];

        return response()->json([
            'success' => true,
            'data' => $transformedNomina
        ]);
    }

    // Actualizar nómina
    public function update(Request $request, $id)
    {
        $nomina = Nomina::findOrFail($id);

        $validated = $request->validate([
            'id_empleado' => 'required|exists:empleados,id_empleado',
            'salario_base' => 'required|numeric|min:0',
            'bono' => 'nullable|numeric|min:0',
            'descuento' => 'nullable|numeric|min:0',
            'total' => 'required|numeric|min:0',
            'fecha_pago' => 'required|date',
        ]);

        $nomina->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Nómina actualizada exitosamente',
            'data' => $nomina
        ]);
    }

    // Eliminar nómina
    public function destroy($id)
    {
        $nomina = Nomina::findOrFail($id);
        $nomina->delete();

        return response()->json([
            'success' => true,
            'message' => 'Nómina eliminada correctamente'
        ]);
    }

    // Procesar pago de nómina
    public function procesarPago(Request $request, $id)
    {
        $nomina = Nomina::findOrFail($id);

        // Update the payment status
        // This is a simplified implementation - you would add your business logic here
        $nomina->estado_pago = 'pagado';
        $nomina->fecha_pago = $request->fecha_pago ?? now();
        $nomina->metodo_pago = $request->metodo_pago ?? 'Transferencia';
        $nomina->save();

        return response()->json([
            'success' => true,
            'message' => 'Pago de nómina procesado exitosamente',
            'data' => $nomina
        ]);
    }

    // Generar boleta de pago
    public function generarBoleta($id)
    {
        $nomina = Nomina::with('empleado.persona')->findOrFail($id);

        // This is a placeholder implementation
        // In a real application, this would generate a payroll receipt PDF
        return response()->json([
            'success' => true,
            'message' => 'Boleta de pago generada exitosamente',
            'data' => 'pdf_data_placeholder'
        ]);
    }
}
