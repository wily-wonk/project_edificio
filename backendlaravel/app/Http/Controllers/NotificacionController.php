<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Notificacion;
use Illuminate\Http\Request;

class NotificacionController extends Controller
{
    public function index()
    {
        $notificaciones = Notificacion::with(['residente.persona', 'empleado'])->get();

        // Transform the data to match frontend expectations
        $transformedNotificaciones = $notificaciones->map(function ($notificacion) {
            // Get the resident name
            $residenteNombre = 'Residente desconocido';
            if ($notificacion->residente && $notificacion->residente->persona) {
                $residenteNombre = trim($notificacion->residente->persona->nombres . ' ' . $notificacion->residente->persona->apellidos);
            }

            return [
                'id' => $notificacion->id_notificacion,
                'tipo' => 'pago_vencido', // This should be dynamic
                'residente' => $residenteNombre,
                'concepto' => $notificacion->titulo,
                'monto' => 150.00, // This should be dynamic
                'dias_vencido' => 5, // This should be calculated
                'dias_restantes' => 0, // This should be calculated
                'canal' => 'email', // This should be dynamic
                'estado' => 'enviado', // This should be dynamic
                'fecha_envio' => $notificacion->fecha_envio,
                // Add other fields as needed
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $transformedNotificaciones
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'titulo'       => 'required|string|max:255',
            'mensaje'      => 'required|string',
            'fecha_envio'  => 'required|date',
            'id_residente' => 'required|exists:residentes,id_residente',
            'id_empleado'  => 'nullable|exists:empleados,id_empleado',
        ]);

        $notificacion = Notificacion::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Notificación creada exitosamente',
            'data' => $notificacion
        ]);
    }

    public function show($id)
    {
        $notificacion = Notificacion::with(['residente.persona', 'empleado'])->findOrFail($id);

        // Get the resident name
        $residenteNombre = 'Residente desconocido';
        if ($notificacion->residente && $notificacion->residente->persona) {
            $residenteNombre = trim($notificacion->residente->persona->nombres . ' ' . $notificacion->residente->persona->apellidos);
        }

        // Transform the data to match frontend expectations
        $transformedNotificacion = [
            'id' => $notificacion->id_notificacion,
            'tipo' => 'pago_vencido',
            'residente' => $residenteNombre,
            'concepto' => $notificacion->titulo,
            'monto' => 150.00,
            'dias_vencido' => 5,
            'dias_restantes' => 0,
            'canal' => 'email',
            'estado' => 'enviado',
            'fecha_envio' => $notificacion->fecha_envio,
        ];

        return response()->json([
            'success' => true,
            'data' => $transformedNotificacion
        ]);
    }

    public function update(Request $request, $id)
    {
        $notificacion = Notificacion::findOrFail($id);
        $notificacion->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Notificación actualizada exitosamente',
            'data' => $notificacion
        ]);
    }

    public function destroy($id)
    {
        Notificacion::destroy($id);

        return response()->json([
            'success' => true,
            'message' => 'Notificación eliminada'
        ]);
    }

    // Custom method for sending automatic reminders
    public function enviarRecordatoriosAutomaticos(Request $request)
    {
        // This is a placeholder implementation
        // In a real application, this would send reminders for overdue payments
        return response()->json([
            'success' => true,
            'message' => 'Recordatorios automáticos enviados exitosamente',
            'data' => [
                'count' => 0 // Number of reminders sent
            ]
        ]);
    }

    // Custom method for sending individual notifications
    public function enviarNotificacion(Request $request, $id)
    {
        $notificacion = Notificacion::findOrFail($id);

        // This is a placeholder implementation
        // In a real application, this would send the notification via the specified channel
        $canal = $request->canal ?? 'email';

        return response()->json([
            'success' => true,
            'message' => "Notificación enviada exitosamente via {$canal}",
            'data' => $notificacion
        ]);
    }
}
