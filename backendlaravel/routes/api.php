<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Auth
use App\Http\Controllers\Api\AuthController;

// Núcleo financiero
use App\Http\Controllers\PagoController;
use App\Http\Controllers\FacturaController;
use App\Http\Controllers\NominaController;
use App\Http\Controllers\NotificacionController;
use App\Http\Controllers\EstadoCuentaController;
use App\Http\Controllers\ReporteController;

// Resto de controladores (ajusta si el nombre/clase difiere en tu proyecto)
use App\Http\Controllers\PersonaController;
use App\Http\Controllers\EdificioController;
use App\Http\Controllers\DepartamentoController;
use App\Http\Controllers\ResidenteController;
use App\Http\Controllers\EmpleadoController;
use App\Http\Controllers\SolicitudController;
use App\Http\Controllers\ServicioController;
use App\Http\Controllers\ConsumoController;
use App\Http\Controllers\BitacoraController;
use App\Http\Controllers\DispositivoController;
use App\Http\Controllers\TipoDispositivoController;
use App\Http\Controllers\AreaComunController;
use App\Http\Controllers\ReservaAreaController;
use App\Http\Controllers\CredencialController;
use App\Http\Controllers\DatoBiometricoController;
use App\Http\Controllers\AutenticacionMultifactorController;
use App\Http\Controllers\ConsentimientoDigitalController;
use App\Http\Controllers\HistorialPagosController;
use App\Http\Controllers\HistorialConsumoController;
use App\Http\Controllers\SensorIOTController;
use App\Http\Controllers\LecturaSensorController;
use App\Http\Controllers\RolController;

/*
|--------------------------------------------------------------------------
| Rutas públicas (sin token)
|--------------------------------------------------------------------------
*/

Route::post('/login',    [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
Route::post('/verify-2fa', [AuthController::class, 'verify2FA']);
Route::post('/email/verify', [AuthController::class, 'verifyEmail']);
Route::post('/email/resend', [AuthController::class, 'resendVerificationEmail']);

// Reportes financieros públicos (solo para pruebas)
Route::get('/reportes/financieros', [ReporteController::class, 'financieros']);

/*
|--------------------------------------------------------------------------
| Rutas protegidas (requieren Bearer token Sanctum)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth:sanctum', 'token.expiration'])->group(function () {
    // Perfil / sesión
    Route::get('/me',      [AuthController::class, 'me']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/change-password', [AuthController::class, 'changePassword']);
    Route::post('/logout',     [AuthController::class, 'logout']);
    Route::post('/logout-all', [AuthController::class, 'logoutAll']);

    // 2FA
    Route::post('/enable-2fa', [AuthController::class, 'enable2FA']);
    Route::post('/disable-2fa', [AuthController::class, 'disable2FA']);

    // Info de usuario autenticado (útil para pruebas)
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // CRUD de todas las entidades (se verán en route:list)
    Route::apiResources([
        'personas'                  => PersonaController::class,
        'edificios'                 => EdificioController::class,
        'departamentos'             => DepartamentoController::class,
        'residentes'                => ResidenteController::class,
        'empleados'                 => EmpleadoController::class,
        'solicitudes'               => SolicitudController::class,
        'servicios'                 => ServicioController::class,
        'consumos'                  => ConsumoController::class,
        'pagos'                     => PagoController::class,
        'facturas'                  => FacturaController::class,
        'notificaciones'            => NotificacionController::class,
        'nominas'                   => NominaController::class,
        'estados-cuenta'            => EstadoCuentaController::class,
        'bitacoras'                 => BitacoraController::class,
        'dispositivos'              => DispositivoController::class,
        'tipos_dispositivo'         => TipoDispositivoController::class,
        'areas_comunes'             => AreaComunController::class,
        'reserva_areas'             => ReservaAreaController::class,
        'credenciales'              => CredencialController::class,
        'datos_biometricos'         => DatoBiometricoController::class,
        'autenticacion_multifactors' => AutenticacionMultifactorController::class,
        'consentimiento_digital'    => ConsentimientoDigitalController::class,
        'historial_pagos'           => HistorialPagosController::class,
        'historial_consumos'        => HistorialConsumoController::class,
        'sensor_iot'                => SensorIOTController::class,
        'lectura_sensor'            => LecturaSensorController::class,
        'rols'                      => RolController::class, // si tu ctrl/tabla es "roles", cámbialo
    ]);

    // Endpoints personalizados ya usados por el frontend
    Route::post('/facturas/generar-automaticas',             [FacturaController::class, 'generarAutomaticas']);
    Route::post('/notificaciones/recordatorios-automaticos', [NotificacionController::class, 'enviarRecordatoriosAutomaticos']);
    Route::patch('/pagos/{id}/pagar',                        [PagoController::class, 'marcarPagoPagado']);
    Route::post('/notificaciones/{id}/enviar',               [NotificacionController::class, 'enviarNotificacion']);

    // Extra de nóminas
    Route::patch('/nominas/{id}/procesar-pago', [NominaController::class, 'procesarPago']);
    Route::get('/nominas/{id}/boleta',          [NominaController::class, 'generarBoleta']);

    // Estados de cuenta
    Route::post('/estados-cuenta/generar-masivos', [EstadoCuentaController::class, 'generarMasivos']);
    Route::get('/estados-cuenta/{id}/pdf',         [EstadoCuentaController::class, 'pdf']);
    Route::post('/estados-cuenta/{id}/enviar',     [EstadoCuentaController::class, 'enviar']);

    // Reportes protegidos
    Route::post('/reportes/ingresos',           [ReporteController::class, 'ingresos']);
    Route::post('/reportes/cartera',            [ReporteController::class, 'cartera']);
    Route::post('/reportes/morosidad',          [ReporteController::class, 'morosidad']);
    Route::get('/reportes/{tipo}/excel',        [ReporteController::class, 'excel']);

    // Lookup para mostrar nombre del residente en Pagos (por id_residente y por id_departamento)
    Route::get('/residentes/lookup', [ResidenteController::class, 'lookup']);
});
