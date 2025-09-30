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

/**
 * @property User $user
 */
class AuthController extends Controller
{
    const MAX_LOGIN_ATTEMPTS = 5;
    const LOGIN_DECAY_SECONDS = 900; // 15 minutos
    const PASSWORD_RESET_ATTEMPTS = 3;
    const PASSWORD_RESET_DECAY = 3600; // 1 hora

    /**
     * Login user
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function login(Request $request)
    {
        // Rate limiting
        $throttleKey = Str::lower($request->email) . '|' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, self::MAX_LOGIN_ATTEMPTS)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            return $this->errorResponse("Demasiados intentos. Espere $seconds segundos.", 429);
        }

        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        if ($validator->fails()) {
            RateLimiter::hit($throttleKey);
            return $this->validationErrorResponse($validator);
        }

        if (Auth::attempt($request->only('email', 'password'))) {
            /** @var User $user */
            $user = Auth::user();

            // Verificar email
            if (!$user->hasVerifiedEmail()) {
                Auth::logout();
                return $this->errorResponse('Por favor verifique su email antes de iniciar sesión.', 403);
            }

            // Verificar cuenta activa
            if (property_exists($user, 'is_active') && !$user->is_active) {
                Auth::logout();
                return $this->errorResponse('Cuenta desactivada.', 403);
            }

            RateLimiter::clear($throttleKey);

            // Token con expiración
            /** @var \Laravel\Sanctum\NewAccessToken $tokenResult */
            $tokenResult = $user->createToken('auth_token', ['*'], now()->addDays(7));
            $token = $tokenResult->plainTextToken;

            // Log seguro
            Log::info('Login exitoso', ['user_id' => $user->id, 'ip' => $request->ip()]);

            return $this->successResponse('Login exitoso', [
                'user' => $this->getUserSafeData($user),
                'access_token' => $token,
                'token_type' => 'Bearer',
                'expires_in' => 604800 // 7 días en segundos
            ]);
        }

        RateLimiter::hit($throttleKey);

        // Log de intento fallido (sin revelar si el email existe)
        Log::warning('Intento de login fallido', ['email' => $request->email, 'ip' => $request->ip()]);

        return $this->errorResponse('Credenciales inválidas', 401);
    }

    /**
     * Register user
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            DB::beginTransaction();

            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
            ]);

            // Enviar email de verificación (requiere implementación)
            // $user->sendEmailVerificationNotification();

            /** @var \Laravel\Sanctum\NewAccessToken $tokenResult */
            $tokenResult = $user->createToken('auth_token', ['*'], now()->addDays(7));
            $token = $tokenResult->plainTextToken;

            DB::commit();

            Log::info('Usuario registrado', ['user_id' => $user->id, 'email' => $user->email]);

            return $this->successResponse('Usuario registrado exitosamente. Por favor verifique su email.', [
                'user' => $this->getUserSafeData($user),
                'access_token' => $token,
                'token_type' => 'Bearer',
                'expires_in' => 604800
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error en registro', ['error' => $e->getMessage()]);
            return $this->errorResponse('Error al registrar el usuario: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Get user profile
     */
    public function me(Request $request)
    {
        $user = $request->user();
        return $this->successResponse('Perfil obtenido exitosamente', $this->getUserSafeData($user));
    }

    /**
     * Update user profile
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $user->id,
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            $emailChanged = $request->has('email') && $request->email !== $user->email;

            $user->update($request->only(['name', 'email']));

            if ($emailChanged) {
                $user->email_verified_at = null;
                $user->save();
                // $user->sendEmailVerificationNotification();

                Log::info('Email actualizado requiere verificación', ['user_id' => $user->id]);

                return $this->successResponse(
                    'Perfil actualizado. Por favor verifique su nuevo email.',
                    $this->getUserSafeData($user)
                );
            }

            Log::info('Perfil actualizado', ['user_id' => $user->id]);
            return $this->successResponse('Perfil actualizado exitosamente', $this->getUserSafeData($user));
        } catch (\Exception $e) {
            Log::error('Error actualizando perfil', ['user_id' => $user->id, 'error' => $e->getMessage()]);
            return $this->errorResponse('Error al actualizar el perfil: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Change password
     */
    public function changePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'current_password' => 'required',
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        $user = $request->user();

        if (!Hash::check($request->current_password, $user->password)) {
            Log::warning('Intento de cambio de contraseña fallido', ['user_id' => $user->id]);
            return $this->errorResponse('La contraseña actual es incorrecta', 422);
        }

        try {
            $user->update([
                'password' => Hash::make($request->new_password)
            ]);

            // Opcional: Invalidar otros tokens
            // $user->tokens()->where('id', '!=', $request->user()->currentAccessToken()->id)->delete();

            Log::info('Contraseña actualizada', ['user_id' => $user->id]);
            return $this->successResponse('Contraseña actualizada exitosamente');
        } catch (\Exception $e) {
            Log::error('Error cambiando contraseña', ['user_id' => $user->id, 'error' => $e->getMessage()]);
            return $this->errorResponse('Error al cambiar la contraseña: ' . $e->getMessage(), 500);
        }
    }

    /**
     * Logout user (current device)
     */
    public function logout(Request $request)
    {
        try {
            $user = $request->user();
            $request->user()->currentAccessToken()->delete();

            Log::info('Logout exitoso', ['user_id' => $user->id]);
            return $this->successResponse('Logout exitoso');
        } catch (\Exception $e) {
            Log::error('Error en logout', ['error' => $e->getMessage()]);
            return $this->errorResponse('Error al cerrar sesión', 500);
        }
    }

    /**
     * Logout all devices
     */
    public function logoutAll(Request $request)
    {
        try {
            $user = $request->user();
            $request->user()->tokens()->delete();

            Log::info('Logout de todos los dispositivos', ['user_id' => $user->id]);
            return $this->successResponse('Logout de todos los dispositivos exitoso');
        } catch (\Exception $e) {
            Log::error('Error en logout all', ['error' => $e->getMessage()]);
            return $this->errorResponse('Error al cerrar sesión en todos los dispositivos', 500);
        }
    }

    /**
     * Forgot password
     */
    public function forgotPassword(Request $request)
    {
        // Rate limiting para reset de contraseña
        $throttleKey = 'password_reset_' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, self::PASSWORD_RESET_ATTEMPTS)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            return $this->errorResponse("Demasiadas solicitudes. Espere $seconds segundos.", 429);
        }

        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email'
        ]);

        if ($validator->fails()) {
            RateLimiter::hit($throttleKey);
            return $this->validationErrorResponse($validator);
        }

        try {
            $user = User::where('email', $request->email)->first();

            if (!$user->hasVerifiedEmail()) {
                return $this->errorResponse('Por favor verifique su email antes de restablecer la contraseña.', 422);
            }

            // Generar token de reset (implementación básica)
            $token = Str::random(60);
            $hashedToken = Hash::make($token);

            DB::table('password_reset_tokens')->updateOrInsert(
                ['email' => $request->email],
                [
                    'email' => $request->email,
                    'token' => $hashedToken,
                    'created_at' => now()
                ]
            );

            // Aquí enviarías el email
            // Mail::to($user->email)->send(new PasswordResetMail($token));

            RateLimiter::clear($throttleKey);
            Log::info('Solicitud de reset de contraseña', ['email' => $request->email]);

            return $this->successResponse('Instrucciones para restablecer la contraseña enviadas a su email');
        } catch (\Exception $e) {
            RateLimiter::hit($throttleKey);
            Log::error('Error en forgot password', ['email' => $request->email, 'error' => $e->getMessage()]);
            return $this->errorResponse('Error al procesar la solicitud', 500);
        }
    }

    /**
     * Reset password
     */
    public function resetPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'token' => 'required',
            'email' => 'required|email|exists:users,email',
            'password' => 'required|string|min:8|confirmed'
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            $resetData = DB::table('password_reset_tokens')
                ->where('email', $request->email)
                ->first();

            if (!$resetData || !Hash::check($request->token, $resetData->token)) {
                return $this->errorResponse('Token inválido o expirado', 422);
            }

            // Verificar expiración (2 horas)
            if (Carbon::parse($resetData->created_at)->addHours(2)->isPast()) {
                DB::table('password_reset_tokens')->where('email', $request->email)->delete();
                return $this->errorResponse('Token expirado', 422);
            }

            $user = User::where('email', $request->email)->first();
            $user->update(['password' => Hash::make($request->password)]);

            // Eliminar token usado
            DB::table('password_reset_tokens')->where('email', $request->email)->delete();

            // Opcional: Invalidar todos los tokens existentes
            $user->tokens()->delete();

            Log::info('Contraseña restablecida', ['user_id' => $user->id]);
            return $this->successResponse('Contraseña restablecida exitosamente');
        } catch (\Exception $e) {
            Log::error('Error en reset password', ['email' => $request->email, 'error' => $e->getMessage()]);
            return $this->errorResponse('Error al restablecer la contraseña', 500);
        }
    }

    /**
     * Verify email
     */
    public function verifyEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'id' => 'required',
            'hash' => 'required',
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            $user = User::find($request->id);

            if (!$user) {
                return $this->errorResponse('Usuario no encontrado', 404);
            }

            if (!hash_equals((string) $request->hash, sha1($user->getEmailForVerification()))) {
                return $this->errorResponse('Enlace de verificación inválido', 422);
            }

            if ($user->hasVerifiedEmail()) {
                return $this->successResponse('Email ya verificado anteriormente');
            }

            $user->markEmailAsVerified();

            Log::info('Email verificado', ['user_id' => $user->id]);
            return $this->successResponse('Email verificado exitosamente');
        } catch (\Exception $e) {
            Log::error('Error verificando email', ['error' => $e->getMessage()]);
            return $this->errorResponse('Error al verificar el email', 500);
        }
    }

    /**
     * Resend verification email
     */
    public function resendVerificationEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email'
        ]);

        if ($validator->fails()) {
            return $this->validationErrorResponse($validator);
        }

        try {
            $user = User::where('email', $request->email)->first();

            if ($user->hasVerifiedEmail()) {
                return $this->errorResponse('El email ya está verificado', 422);
            }

            // $user->sendEmailVerificationNotification();

            Log::info('Email de verificación reenviado', ['user_id' => $user->id]);
            return $this->successResponse('Email de verificación reenviado');
        } catch (\Exception $e) {
            Log::error('Error reenviando email de verificación', ['error' => $e->getMessage()]);
            return $this->errorResponse('Error al reenviar el email de verificación', 500);
        }
    }

    // ==================== HELPER METHODS ====================

    /**
     * Get safe user data (sin información sensible)
     */
    private function getUserSafeData(User $user)
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'email_verified' => !is_null($user->email_verified_at),
            'created_at' => $user->created_at,
            'updated_at' => $user->updated_at,
        ];
    }

    /**
     * Success response helper
     */
    private function successResponse($message, $data = null, $statusCode = 200)
    {
        $response = [
            'success' => true,
            'message' => $message,
        ];

        if ($data !== null) {
            $response['data'] = $data;
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Error response helper
     */
    private function errorResponse($message, $statusCode = 400)
    {
        return response()->json([
            'success' => false,
            'message' => $message
        ], $statusCode);
    }

    /**
     * Validation error response helper
     */
    private function validationErrorResponse($validator)
    {
        return response()->json([
            'success' => false,
            'message' => 'Error de validación',
            'errors' => $validator->errors()
        ], 422);
    }
}
