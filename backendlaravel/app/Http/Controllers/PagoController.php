<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Pago;
use Illuminate\Http\Request;

class PagoController extends Controller
{
    public function index()
    {
        $pagos = Pago::with(['servicio', 'departamento.residentes.persona'])->get();

        // Transform the data to match frontend expectations
        $transformedPagos = $pagos->map(function ($pago) {
            // Get the resident name
            $residenteNombre = 'Residente desconocido';
            if ($pago->departamento && $pago->departamento->residentes) {
                foreach ($pago->departamento->residentes as $residente) {
                    if ($residente->persona) {
                        $residenteNombre = trim($residente->persona->nombres . ' ' . $residente->persona->apellidos);
                        if (!empty($residenteNombre)) {
                            break;
                        }
                    }
                }
            }

            return [
                'id' => $pago->id_pago,
                'concepto' => $pago->concepto,
                'monto' => $pago->costo_total,
                'metodo_pago' => $pago->metodo,
                'fecha_vencimiento' => $pago->periodo_fin,
                'estado' => 'pendiente', // This should be determined by your business logic
                'departamento' => $pago->departamento ? $pago->departamento->nro_depa : null,
                'residente' => $residenteNombre,
                'dias_vencido' => 0, // This should be calculated based on current date
                // Add other fields as needed
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $transformedPagos
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'concepto'       => 'required|string|max:150',
            'periodo_ini'    => 'required|date',
            'periodo_fin'    => 'required|date|after_or_equal:periodo_ini',
            'metodo'         => 'required|string|max:50',
            'costo_total'    => 'required|numeric',
            'id_servicio'    => 'required|exists:servicios,id_servicio',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
            'id_reserva'     => 'required|exists:reserva_areas,id_reserva',
        ]);

        $pago = Pago::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Pago registrado exitosamente',
            'data' => $pago
        ]);
    }

    public function show($id)
    {
        $pago = Pago::with(['servicio', 'departamento.residentes.persona'])->findOrFail($id);

        // Get the resident name
        $residenteNombre = 'Residente desconocido';
        if ($pago->departamento && $pago->departamento->residentes) {
            foreach ($pago->departamento->residentes as $residente) {
                if ($residente->persona) {
                    $residenteNombre = trim($residente->persona->nombres . ' ' . $residente->persona->apellidos);
                    if (!empty($residenteNombre)) {
                        break;
                    }
                }
            }
        }

        // Transform the data to match frontend expectations
        $transformedPago = [
            'id' => $pago->id_pago,
            'concepto' => $pago->concepto,
            'monto' => $pago->costo_total,
            'metodo_pago' => $pago->metodo,
            'fecha_vencimiento' => $pago->periodo_fin,
            'estado' => 'pendiente',
            'departamento' => $pago->departamento ? $pago->departamento->nro_depa : null,
            'residente' => $residenteNombre,
            'dias_vencido' => 0,
        ];

        return response()->json([
            'success' => true,
            'data' => $transformedPago
        ]);
    }

    public function update(Request $request, $id)
    {
        $pago = Pago::findOrFail($id);

        $validated = $request->validate([
            'concepto'       => 'required|string|max:150',
            'periodo_ini'    => 'required|date',
            'periodo_fin'    => 'required|date|after_or_equal:periodo_ini',
            'metodo'         => 'required|string|max:50',
            'costo_total'    => 'required|numeric',
            'id_servicio'    => 'required|exists:servicios,id_servicio',
            'id_departamento' => 'required|exists:departamentos,id_departamento',
            'id_reserva'     => 'required|exists:reserva_areas,id_reserva',
        ]);

        $pago->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Pago actualizado exitosamente',
            'data' => $pago
        ]);
    }

    public function destroy($id)
    {
        $pago = Pago::findOrFail($id);
        $pago->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pago eliminado correctamente'
        ]);
    }

    // Custom method for marking payment as paid
    public function marcarPagoPagado(Request $request, $id)
    {
        $pago = Pago::findOrFail($id);

        // Update the payment status
        $pago->estado = 'pagado';
        $pago->fecha_pago = $request->fecha_pago ?? now();
        $pago->metodo_pago = $request->metodo_pago ?? $pago->metodo;
        $pago->save();

        return response()->json([
            'success' => true,
            'message' => 'Pago marcado como pagado exitosamente',
            'data' => $pago
        ]);
    }
}
