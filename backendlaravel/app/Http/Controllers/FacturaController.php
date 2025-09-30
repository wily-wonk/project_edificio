<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Factura;
use Illuminate\Http\Request;

class FacturaController extends Controller
{
    public function index()
    {
        $facturas = Factura::with(['residente.persona', 'consumo'])->get();

        // Transform the data to match frontend expectations
        $transformedFacturas = $facturas->map(function ($factura) {
            // Get the resident name
            $residenteNombre = 'Residente desconocido';
            if ($factura->residente && $factura->residente->persona) {
                $residenteNombre = trim($factura->residente->persona->nombres . ' ' . $factura->residente->persona->apellidos);
            }

            return [
                'id' => $factura->id_factura,
                'numero' => $factura->id_factura, // You might want to generate a proper invoice number
                'residente' => $residenteNombre,
                'conceptos' => ['Servicio básico', 'Mantenimiento'], // This should be dynamic based on actual data
                'subtotal' => $factura->monto_total * 0.82, // Assuming 18% tax
                'igv' => $factura->monto_total * 0.18,
                'total' => $factura->monto_total,
                'estado' => 'emitida', // This should be determined by your business logic
                'fecha_emision' => $factura->fecha_emision,
                // Add other fields as needed
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $transformedFacturas
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'fecha_emision' => 'required|date',
            'monto_total'   => 'required|numeric',
            'id_residente'  => 'required|exists:residentes,id_residente',
            'id_consumo'    => 'required|exists:consumos,id_consumo',
        ]);

        $factura = Factura::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Factura generada exitosamente',
            'data' => $factura
        ]);
    }

    public function show($id)
    {
        $factura = Factura::with(['residente.persona', 'consumo'])->findOrFail($id);

        // Get the resident name
        $residenteNombre = 'Residente desconocido';
        if ($factura->residente && $factura->residente->persona) {
            $residenteNombre = trim($factura->residente->persona->nombres . ' ' . $factura->residente->persona->apellidos);
        }

        // Transform the data to match frontend expectations
        $transformedFactura = [
            'id' => $factura->id_factura,
            'numero' => $factura->id_factura,
            'residente' => $residenteNombre,
            'conceptos' => ['Servicio básico', 'Mantenimiento'],
            'subtotal' => $factura->monto_total * 0.82,
            'igv' => $factura->monto_total * 0.18,
            'total' => $factura->monto_total,
            'estado' => 'emitida',
            'fecha_emision' => $factura->fecha_emision,
        ];

        return response()->json([
            'success' => true,
            'data' => $transformedFactura
        ]);
    }

    public function update(Request $request, $id)
    {
        $factura = Factura::findOrFail($id);
        $factura->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Factura actualizada exitosamente',
            'data' => $factura
        ]);
    }

    public function destroy($id)
    {
        Factura::destroy($id);

        return response()->json([
            'success' => true,
            'message' => 'Factura eliminada'
        ]);
    }

    // Custom method for generating automatic invoices
    public function generarAutomaticas(Request $request)
    {
        // This is a placeholder implementation
        // In a real application, this would generate invoices for all residents
        return response()->json([
            'success' => true,
            'message' => 'Facturas automáticas generadas exitosamente',
            'data' => [
                'count' => 0 // Number of invoices generated
            ]
        ]);
    }
}
