<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ReporteController extends Controller
{
    public function financieros(Request $request)
    {
        // This is a placeholder implementation
        // In a real application, this would fetch report data from the database
        $reportes = [
            [
                'id' => 1,
                'nombre' => 'Reporte de Ingresos Septiembre 2025',
                'tipo' => 'ingresos',
                'periodo' => '2025-09',
                'total_facturado' => 15000.00,
                'total_cobrado' => 12500.00,
                'pendiente_cobro' => 2500.00,
                'fecha_generacion' => '2025-09-23 10:30:00'
            ],
            [
                'id' => 2,
                'nombre' => 'Reporte de Cartera Agosto 2025',
                'tipo' => 'cartera',
                'periodo' => '2025-08',
                'total_facturado' => 14250.50,
                'total_cobrado' => 13800.75,
                'pendiente_cobro' => 449.75,
                'fecha_generacion' => '2025-09-22 15:45:00'
            ],
            [
                'id' => 3,
                'nombre' => 'Reporte de Morosidad General',
                'tipo' => 'morosidad',
                'periodo' => '2025-09',
                'total_facturado' => 28500.00,
                'total_cobrado' => 25200.00,
                'pendiente_cobro' => 3300.00,
                'fecha_generacion' => '2025-09-23 09:15:00'
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $reportes
        ]);
    }

    public function ingresos(Request $request)
    {
        $request->validate([
            'periodo' => 'required|string|max:7'
        ]);

        $periodo = $request->periodo;

        // This is a placeholder implementation
        // In a real application, this would generate an income report
        return response()->json([
            'success' => true,
            'message' => "Reporte de ingresos generado para el periodo {$periodo}",
            'data' => [
                'periodo' => $periodo,
                'total_ingresos' => 15000.00,
                'detalle' => [
                    'cuotas' => 12000.00,
                    'multas' => 500.00,
                    'servicios' => 2500.00
                ]
            ]
        ]);
    }

    public function cartera(Request $request)
    {
        $request->validate([
            'periodo' => 'required|string|max:7'
        ]);

        $periodo = $request->periodo;

        // This is a placeholder implementation
        // In a real application, this would generate a portfolio report
        return response()->json([
            'success' => true,
            'message' => "Reporte de cartera generado para el periodo {$periodo}",
            'data' => [
                'periodo' => $periodo,
                'total_cartera' => 14250.50,
                'cobrado' => 13800.75,
                'pendiente' => 449.75
            ]
        ]);
    }

    public function morosidad(Request $request)
    {
        // This is a placeholder implementation
        // In a real application, this would generate a delinquency report
        return response()->json([
            'success' => true,
            'message' => 'Reporte de morosidad generado',
            'data' => [
                'total_morosidad' => 3300.00,
                'detalle' => [
                    'residentes_morosos' => 8,
                    'promedio_atraso' => 45.5
                ]
            ]
        ]);
    }

    public function excel($tipo, Request $request)
    {
        $periodo = $request->get('periodo', '2025-09');

        // This is a placeholder implementation
        // In a real application, this would generate an Excel file
        return response()->json([
            'success' => true,
            'message' => "Reporte Excel de {$tipo} generado para el periodo {$periodo}",
            'data' => [
                'tipo' => $tipo,
                'periodo' => $periodo,
                'filename' => "reporte-{$tipo}-{$periodo}.xlsx"
            ]
        ]);
    }
}
