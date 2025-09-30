<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Carbon\Carbon;

use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use App\Models\Residente;
use App\Models\AutenticacionMultifactor;
// Si usas Spatie:
use Spatie\Permission\Traits\HasRoles; // (el modelo User ya debería usarlo)

class AuthController extends Controller
{
    // ===== Rate limiting =====
    const LOGIN_ATTEMPTS_LIMIT        = 5;
    const LOGIN_LOCKOUT_SECONDS       = 900;   // 15 min
    const PASSWORD_RESET_ATTEMPTS     = 3;
    const PASSWORD_RESET_LOCKOUT_SEC  = 3600;  // 60 min

    // ===== LOGIN (role opcional - Opción B) =====
    public function login(Request $request)
    {
        $throttleKey = Str::lower((string)$request->email) . '|' . $request->ip();
        $lockoutKey  = 'lockout_' . $throttleKey;

        // Bloqueo activo
        if (cache()->has($lockoutKey)) {
            $seconds = (int) cache()->get($lockoutKey);
            return $this->errorResponse("Cuenta bloqueada temporalmente. Intente en {$seconds} segundos.", 429);
        }

        // Límite de intentos
        if (RateLimiter::tooManyAttempts($throttleKey, self::LOGIN_ATTEMPTS_LIMIT)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            cache()->put($lockoutKey, $seconds, $seconds);

            $this->logSecurityEvent(null, 'account_lockout', 'Bloqueo por intentos fallidos: ' . $request->email, 'alto', $request);
            return $this->errorResponse("Demasiados intentos. Cuenta bloqueada temporalmente. Intente en {$seconds} segundos.", 429);
        }

        // Validación básica: role opcional
        $validator = Validator::make($request->all(), [
            'email'    => 'required|email',
            'password' => 'required|string|min:6',
            'role'     => 'sometimes|nullable|string|in:empleado,residente,administrador'
        ]);

        if ($validator->fails()) {
            RateLimiter::hit($throttleKey);
            return $this->validationErrorResponse($validator);
        }

        $credentials = $request->only('email', 'password');

        if (!Auth::attempt($credentials)) {
            RateLimiter::hit($throttleKey);
            $this->logSecurityEvent(null, 'login_failed', 'Login fallido para: ' . $request->email, 'medio', $request);
            return $this->errorResponse('Credenciales incorrectas', 401);
        }

        /** @var User $user */
        $user = Auth::user();

        /** @var User $user */
        $user = Auth::user();

        // Check if email verification is required
        $needsEmailVerification = is_null($user->email_verified_at);

        // Cuenta activa (si tu modelo tiene is_active)
        if (property_exists($user, 'is_active') && $user->is_active === 0) {
            Auth::logout();
            return $this->errorResponse('Cuenta desactivada.', 401);
        }

        // Si el cliente mandó role, se valida aquí (NO en la validación inicial)
        if ($request->filled('role')) {
            $role = $request->string('role')->toString();
            if (!$this->userHasRole($user, $role)) {
                RateLimiter::hit($throttleKey);
                Auth::logout();
                return $this->errorResponse('Rol no autorizado para este usuario', 401);
            }
        }

        // ¿2FA habilitado?
        if ($this->is2FAEnabled($user)) {
            $twoFactorToken = Str::upper(Str::random(6));
            cache()->put('2fa_token_' . $user->id, $twoFactorToken, 300); // 5 min

            RateLimiter::clear($throttleKey);
            cache()->forget($lockoutKey);

            // Aquí enviarías el token por email/SMS/app
            $this->logSecurityEvent($user, '2fa_challenge', 'Se envió token 2FA', 'bajo', $request);

            return response()->json([
                'success'      => true,
                'requires_2fa' => true,
                'message'      => 'Se requiere autenticación de dos factores.',
                'data'         => [
                    'user_id' => $user->id,
                    'email'   => $user->email,
                ]
            ]);
        }

        // Éxito
        RateLimiter::clear($throttleKey);
        cache()->forget($lockoutKey);

        $token = $this->createTokenForUser($user, 'auth_token');

        $roleForPayload = $request->filled('role') ? $request->role : $this->getUserRole($user);

        $this->logSecurityEvent($user, 'login_success', 'Inicio de sesión exitoso', 'bajo', $request);

        return $this->successResponse('Login exitoso', [
            'user'         => $this->getUserData($user, $roleForPayload),
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'role'         => $roleForPayload,
            'expires_in'   => 60 * 60 * 24 * 7, // 7 días en segundos
            'needs_email_verification' => $needsEmailVerification,
        ]);
    }

    // ===== Verificar 2FA =====
    public function verify2FA(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'token'   => 'required|string|size:6',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $user = User::find($request->user_id);
        $expected = cache('2fa_token_' . $user->id);

        if (!$expected || $expected !== $request->token) {
            $this->logSecurityEvent($user, '2fa_failed', '2FA inválido', 'medio', $request);
            return $this->errorResponse('Código 2FA incorrecto o expirado', 401);
        }

        cache()->forget('2fa_token_' . $user->id);

        $token = $this->createTokenForUser($user, 'auth_token');
        $role  = $this->getUserRole($user);

        $this->logSecurityEvent($user, '2fa_success', '2FA exitoso', 'bajo', $request);

        return $this->successResponse('Autenticación de dos factores exitosa', [
            'user'         => $this->getUserData($user, $role),
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'role'         => $role,
        ]);
    }

    // ===== REGISTER (role opcional; crear/ligar Persona por correo) =====
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'      => 'required|string|max:255',
            'email'     => 'required|string|email|max:255|unique:users',
            'password'  => 'required|string|min:8|confirmed',
            'role'      => 'sometimes|nullable|string|in:empleado,residente,administrador',

            // Datos de Persona (opcionales; si faltan, se crea con lo disponible)
            'nombres'   => 'sometimes|nullable|string|max:100',
            'apellidos' => 'sometimes|nullable|string|max:100',
            'telefono'  => 'sometimes|nullable|string|max:30',
            'fecha_nac' => 'sometimes|nullable|date',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            DB::beginTransaction();

            // 1) Buscar o crear Persona por correo
            $persona = Persona::where('correo', $request->email)->first();
            if (!$persona) {
                $persona = Persona::create([
                    'nombres'   => $request->input('nombres', $request->name),
                    'apellidos' => $request->input('apellidos', ''),
                    'correo'    => $request->email,
                    'telefono'  => $request->input('telefono'),
                    'fecha_nac' => $request->input('fecha_nac'),
                ]);
            } else {
                // Si vino info nueva de persona, se actualiza suavemente
                $persona->update(array_filter([
                    'nombres'   => $request->input('nombres'),
                    'apellidos' => $request->input('apellidos'),
                    'telefono'  => $request->input('telefono'),
                    'fecha_nac' => $request->input('fecha_nac'),
                ], fn($v) => !is_null($v)));
            }

            // 2) Crear usuario y enlazar persona
            /** @var User $user */
            $user = User::create([
                'name'        => $request->name,
                'email'       => $request->email,
                'password'    => Hash::make($request->password),
                'id_persona'  => $persona->id_persona ?? $persona->id ?? null, // ajusta según PK de tu tabla
            ]);

            // 3) Asignar rol si viene
            $role = $request->input('role');
            if ($role) {
                // Si usas Spatie:
                if (method_exists($user, 'assignRole')) {
                    $user->assignRole($role);
                }
                // Crear registros específicos
                if ($role === 'empleado' && !$user->empleado) {
                    Empleado::create([
                        'cargo'        => 'Empleado',
                        'turno'        => 'diurno',
                        'sueldo'       => 0,
                        'id_persona'   => $user->id_persona,
                        'fecha_contratacion' => now(),
                    ]);
                }
                if ($role === 'residente' && !$user->residente) {
                    Residente::create([
                        'id_persona' => $user->id_persona,
                        // Completa otros campos de tu dominio si son NOT NULL
                        'relacion_titular'       => null,
                        'es_encargado'           => false,
                        'fecha_inicio_residencia' => now(),
                    ]);
                }
            }

            // 4) Generar token verificación email
            $verificationToken = Str::random(60);
            DB::table('email_verification_tokens')->updateOrInsert(
                ['email' => $user->email],
                [
                    'email'      => $user->email,
                    'token'      => Hash::make($verificationToken),
                    'created_at' => Carbon::now()
                ]
            );
            // Aquí enviarías el correo con $verificationToken

            // For development/testing, auto-verify email
            if (config('app.env') === 'local') {
                $user->email_verified_at = now();
                $user->save();
            }

            // Crear token de acceso (opcional, muchas apps lo dan tras verificar)
            $accessToken = $this->createTokenForUser($user, 'auth_token');

            DB::commit();

            $this->logSecurityEvent($user, 'registration', 'Usuario registrado', 'bajo', $request);

            return $this->successResponse('Usuario registrado. Verifique su correo electrónico.', [
                'user'         => $this->getUserData($user, $role ?? $this->getUserRole($user)),
                'access_token' => $accessToken,
                'token_type'   => 'Bearer',
                'expires_in'   => 60 * 60 * 24 * 7,
            ], 201);
        } catch (\Throwable $e) {
            DB::rollBack();
            Log::error('Error en registro', ['err' => $e->getMessage()]);
            return $this->errorResponse('Error al registrar el usuario: ' . $e->getMessage(), 500);
        }
    }

    // ===== Verificar Email =====
    public function verifyEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'token' => 'required',
            'email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $record = DB::table('email_verification_tokens')->where('email', $request->email)->first();
        if (!$record || !Hash::check($request->token, $record->token)) {
            return $this->errorResponse('Token de verificación inválido o expirado', 422);
        }

        if (Carbon::parse($record->created_at)->addHours(24)->isPast()) {
            DB::table('email_verification_tokens')->where('email', $request->email)->delete();
            return $this->errorResponse('Token de verificación expirado', 422);
        }

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return $this->errorResponse('Usuario no encontrado', 404);
        }

        if ($user->email_verified_at) {
            return $this->successResponse('Email ya verificado anteriormente');
        }

        $user->email_verified_at = now();
        $user->save();

        DB::table('email_verification_tokens')->where('email', $request->email)->delete();

        $this->logSecurityEvent($user, 'email_verification_success', 'Email verificado', 'bajo', $request);

        return $this->successResponse('Correo electrónico verificado exitosamente');
    }

    // ===== Reenviar verificación de Email =====
    public function resendVerificationEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return $this->errorResponse('Usuario no encontrado', 404);
        }
        if ($user->email_verified_at) {
            return $this->errorResponse('El correo electrónico ya está verificado', 422);
        }

        $token = Str::random(60);
        DB::table('email_verification_tokens')->updateOrInsert(
            ['email' => $user->email],
            [
                'email'      => $user->email,
                'token'      => Hash::make($token),
                'created_at' => now(),
            ]
        );
        // Enviar email con $token

        $this->logSecurityEvent($user, 'resend_verification_email', 'Reenvío verificación', 'bajo', $request);

        return $this->successResponse('Correo de verificación reenviado');
    }

    // ===== Perfil =====
    public function me(Request $request)
    {
        $user = $request->user();
        $role = $this->getUserRole($user);

        return $this->successResponse('Perfil obtenido', $this->getUserData($user, $role));
    }

    public function updateProfile(Request $request)
    {
        /** @var User $user */
        $user = $request->user();

        $validator = Validator::make($request->all(), [
            'name'      => 'sometimes|required|string|max:255',
            'email'     => 'sometimes|required|string|email|max:255|unique:users,email,' . $user->id,
            // Persona opcional
            'nombres'   => 'sometimes|nullable|string|max:100',
            'apellidos' => 'sometimes|nullable|string|max:100',
            'telefono'  => 'sometimes|nullable|string|max:30',
            'fecha_nac' => 'sometimes|nullable|date',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            $emailChanged = $request->filled('email') && $request->email !== $user->email;

            $user->update($request->only(['name', 'email']));

            // Si cambió email, marcar no verificado y emitir nuevo token
            if ($emailChanged) {
                $user->email_verified_at = null;
                $user->save();

                $token = Str::random(60);
                DB::table('email_verification_tokens')->updateOrInsert(
                    ['email' => $user->email],
                    [
                        'email'      => $user->email,
                        'token'      => Hash::make($token),
                        'created_at' => now(),
                    ]
                );
                // Enviar email con $token

                $this->logSecurityEvent($user, 'email_update_requires_verification', 'Actualización de email requiere verificación', 'medio', $request);

                return $this->successResponse('Perfil actualizado. Verifique su nuevo email.', $this->getUserData($user, $this->getUserRole($user)));
            }

            // Actualizar persona si existe
            if ($user->persona) {
                $user->persona->update($request->only(['nombres', 'apellidos', 'telefono', 'fecha_nac']));
            }

            $this->logSecurityEvent($user, 'profile_update', 'Perfil actualizado', 'bajo', $request);

            return $this->successResponse('Perfil actualizado exitosamente', $this->getUserData($user, $this->getUserRole($user)));
        } catch (\Throwable $e) {
            Log::error('Error updateProfile', ['err' => $e->getMessage()]);
            return $this->errorResponse('Error al actualizar el perfil: ' . $e->getMessage(), 500);
        }
    }

    // ===== Password =====
    public function changePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'current_password' => 'required',
            'new_password'     => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $user = $request->user();

        if (!Hash::check($request->current_password, $user->password)) {
            $this->logSecurityEvent($user, 'password_change_failed', 'Contraseña actual incorrecta', 'medio', $request);
            return $this->errorResponse('La contraseña actual es incorrecta', 422);
        }

        $user->update(['password' => Hash::make($request->new_password)]);

        $this->logSecurityEvent($user, 'password_change_success', 'Contraseña cambiada', 'bajo', $request);

        return $this->successResponse('Contraseña actualizada exitosamente');
    }

    public function forgotPassword(Request $request)
    {
        $throttleKey = 'password_reset_' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, self::PASSWORD_RESET_ATTEMPTS)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            return $this->errorResponse("Demasiadas solicitudes. Intente en {$seconds} segundos.", 429);
        }

        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email'
        ]);
        if ($validator->fails()) {
            RateLimiter::hit($throttleKey);
            return $this->validationErrorResponse($validator);
        }

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            RateLimiter::hit($throttleKey);
            return $this->errorResponse('Usuario no encontrado', 404);
        }
        if (is_null($user->email_verified_at)) {
            return $this->errorResponse('Verifique su correo antes de restablecer la contraseña.', 422);
        }

        $token = Str::random(60);
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $request->email],
            [
                'email'      => $request->email,
                'token'      => Hash::make($token),
                'created_at' => now(),
            ]
        );
        // Enviar email con $token

        RateLimiter::clear($throttleKey);

        $this->logSecurityEvent($user, 'password_reset_request', 'Solicitud reset password', 'bajo', $request);

        return $this->successResponse('Instrucciones enviadas a su correo');
    }

    public function resetPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'token'    => 'required',
            'email'    => 'required|email|exists:users,email',
            'password' => 'required|string|min:8|confirmed'
        ]);
        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $record = DB::table('password_reset_tokens')->where('email', $request->email)->first();
        if (!$record || !Hash::check($request->token, $record->token)) {
            return $this->errorResponse('Token inválido o expirado', 422);
        }
        if (Carbon::parse($record->created_at)->addHours(2)->isPast()) {
            DB::table('password_reset_tokens')->where('email', $request->email)->delete();
            return $this->errorResponse('Token de restablecimiento expirado', 422);
        }

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return $this->errorResponse('Usuario no encontrado', 404);
        }

        $user->update(['password' => Hash::make($request->password)]);

        // Invalidar todos los tokens Sanctum (opcional)
        if (method_exists($user, 'tokens')) {
            $user->tokens()->delete();
        }

        DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        $this->logSecurityEvent($user, 'password_reset_success', 'Password restablecida', 'bajo', $request);

        return $this->successResponse('Contraseña restablecida exitosamente');
    }

    // ===== Logout =====
    public function logout(Request $request)
    {
        $user = $request->user();
        $request->user()->currentAccessToken()->delete();

        $this->logSecurityEvent($user, 'logout', 'Cierre de sesión', 'bajo', $request);

        return $this->successResponse('Logout exitoso');
    }

    public function logoutAll(Request $request)
    {
        $user = $request->user();
        $user->tokens()->delete();

        $this->logSecurityEvent($user, 'logout_all', 'Cierre de sesión en todos los dispositivos', 'medio', $request);

        return $this->successResponse('Logout de todos los dispositivos exitoso');
    }

    // ===== 2FA =====
    public function enable2FA(Request $request)
    {
        $user = $request->user();

        $existing = AutenticacionMultifactor::where('id_persona', $user->id_persona)->first();
        if ($existing) {
            return $this->errorResponse('La autenticación de dos factores ya está habilitada', 422);
        }

        $auth2FA = AutenticacionMultifactor::create([
            'metodo_1'   => 'email',
            'metodo_2'   => 'app',
            'id_persona' => $user->id_persona,
        ]);

        $this->logSecurityEvent($user, '2fa_enabled', '2FA habilitado', 'bajo', $request);

        return $this->successResponse('Autenticación de dos factores habilitada', [
            'qr_code_url' => 'https://example.com/qr-code', // Placeholder
            'auth_record' => $auth2FA,
        ]);
    }

    public function disable2FA(Request $request)
    {
        $user = $request->user();
        $auth2FA = AutenticacionMultifactor::where('id_persona', $user->id_persona)->first();

        if (!$auth2FA) {
            return $this->errorResponse('2FA no está habilitado', 422);
        }

        $auth2FA->delete();

        $this->logSecurityEvent($user, '2fa_disabled', '2FA deshabilitado', 'bajo', $request);

        return $this->successResponse('Autenticación de dos factores deshabilitada');
    }

    // ===== Helpers =====
    private function createTokenForUser(User $user, string $name): string
    {
        $newToken = $user->createToken($name, ['*'], now()->addDays(7));
        return $newToken->plainTextToken;
    }

    private function userHasRole(User $user, string $role): bool
    {
        // Basado en relaciones y/o Spatie
        return match ($role) {
            'empleado'       => !is_null($user->empleado),
            'residente'      => !is_null($user->residente),
            'administrador'  => (method_exists($user, 'hasAnyRole') && $user->hasAnyRole(['administrador', 'Administrador', 'admin']))
                || (method_exists($user, 'hasRole') && ($user->hasRole('administrador') || $user->hasRole('Administrador') || $user->hasRole('admin'))),
            default          => false,
        };
    }

    private function is2FAEnabled(User $user): bool
    {
        return AutenticacionMultifactor::where('id_persona', $user->id_persona)->exists();
    }

    private function getUserRole(User $user): string
    {
        if ($user->empleado) return 'empleado';
        if ($user->residente) return 'residente';
        if (method_exists($user, 'hasAnyRole') && $user->hasAnyRole(['administrador', 'Administrador', 'admin'])) return 'administrador';
        if (method_exists($user, 'hasRole') && ($user->hasRole('administrador') || $user->hasRole('Administrador') || $user->hasRole('admin'))) return 'administrador';
        return 'usuario';
    }

    private function getUserData(User $user, ?string $role = null): array
    {
        $role = $role ?: $this->getUserRole($user);

        $data = [
            'id'               => $user->id,
            'name'             => $user->name,
            'email'            => $user->email,
            'role'             => $role,
            'email_verified_at' => $user->email_verified_at,
            'created_at'       => $user->created_at,
            'updated_at'       => $user->updated_at,
        ];

        if ($user->persona) {
            $data['persona'] = [
                'id_persona' => $user->persona->id_persona ?? $user->persona->id ?? null,
                'nombres'    => $user->persona->nombres,
                'apellidos'  => $user->persona->apellidos,
                'correo'     => $user->persona->correo,
                'telefono'   => $user->persona->telefono,
                'foto_url'   => $user->persona->foto_url,
                'fecha_nac'  => $user->persona->fecha_nac,
            ];
        }

        if ($role === 'empleado' && $user->empleado) {
            $data['empleado'] = [
                'id_empleado'        => $user->empleado->id_empleado ?? null,
                'cargo'              => $user->empleado->cargo,
                'turno'              => $user->empleado->turno,
                'sueldo'             => $user->empleado->sueldo,
                'fecha_contratacion' => $user->empleado->fecha_contratacion,
            ];
        }

        if ($role === 'residente' && $user->residente) {
            $data['residente'] = [
                'id_residente'            => $user->residente->id_residente ?? null,
                'relacion_titular'        => $user->residente->relacion_titular,
                'es_encargado'            => $user->residente->es_encargado,
                'fecha_inicio_residencia' => $user->residente->fecha_inicio_residencia,
                'fecha_fin_residencia'    => $user->residente->fecha_fin_residencia,
            ];
        }

        return $data;
    }

    private function getUserSafeData(User $user): array
    {
        return [
            'id'              => $user->id,
            'name'            => $user->name,
            'email'           => $user->email,
            'email_verified'  => !is_null($user->email_verified_at),
            'created_at'      => $user->created_at,
            'updated_at'      => $user->updated_at,
        ];
    }

    private function successResponse(string $message, $data = null, int $status = 200)
    {
        $res = ['success' => true, 'message' => $message];
        if (!is_null($data)) $res['data'] = $data;
        return response()->json($res, $status);
    }

    private function errorResponse(string $message, int $status = 400)
    {
        return response()->json(['success' => false, 'message' => $message], $status);
    }

    private function validationErrorResponse($validator)
    {
        return response()->json([
            'success' => false,
            'message' => 'Error de validación',
            'errors'  => $validator->errors()
        ], 422);
    }

    private function logSecurityEvent($user, string $type, string $description, string $riskLevel, Request $request): void
    {
        try {
            $ip   = $request->ip();
            $ua   = $request->userAgent();
            $auth = str_contains($type, '2fa') ? '2fa' : 'password';

            // Si tienes un modelo EventoSeguridad:
            if (class_exists(\App\Models\EventoSeguridad::class)) {
                \App\Models\EventoSeguridad::create([
                    'tipo'                  => $type,
                    'fecha_hora'            => now(),
                    'resultado'             => (str_contains($type, 'success') || str_contains($type, 'verified')) ? 'exitoso' : 'fallido',
                    'nivel_riesgo'          => $riskLevel,
                    'evidencia_url'         => null,
                    'metodo_autenticacion'  => $auth,
                    'id_dispositivo'        => 1, // placeholder
                    'descripcion'           => $description ?? null,
                    'ip'                    => $ip ?? null,
                    'user_agent'            => $ua ?? null,
                    'id_usuario'            => $user->id ?? null,
                ]);
            } else {
                Log::info('SEC-EVENT', compact('type', 'description', 'riskLevel', 'ip', 'ua'));
            }
        } catch (\Throwable $e) {
            Log::error('Failed to log security event: ' . $e->getMessage());
        }
    }
}
