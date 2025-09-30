<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use App\Models\AutenticacionMultifactor;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class TwoFactorAuthTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $persona;
    protected $empleado;
    protected $auth2FA;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a persona
        $this->persona = Persona::create([
            'nombres' => 'Test',
            'apellidos' => 'User',
            'correo' => 'test@example.com',
        ]);

        // Create a user
        $this->user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $this->persona->id_persona,
        ]);

        // Create an employee
        $this->empleado = Empleado::create([
            'cargo' => 'Administrador',
            'turno' => 'diurno',
            'sueldo' => 5000,
            'id_persona' => $this->persona->id_persona,
        ]);

        // Verify email
        $this->user->email_verified_at = now();
        $this->user->save();

        // Create 2FA record
        $this->auth2FA = AutenticacionMultifactor::create([
            'metodo_1' => 'email',
            'metodo_2' => 'app',
            'id_persona' => $this->persona->id_persona,
        ]);
    }

    /** @test */
    public function it_requires_2fa_for_users_with_2fa_enabled()
    {
        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'requires_2fa' => true,
            'message' => 'Se requiere autenticación de dos factores',
        ]);
    }

    /** @test */
    public function it_can_verify_2fa_token()
    {
        // First login to get the 2FA requirement
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $userId = $loginResponse->json('data.user_id');

        // Generate and store a 2FA token (simulating what happens in the controller)
        $twoFactorToken = '123456';
        Cache::put('2fa_token_' . $userId, $twoFactorToken, 300);

        $response = $this->postJson('/api/verify-2fa', [
            'user_id' => $userId,
            'token' => $twoFactorToken,
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Autenticación de dos factores exitosa',
        ]);

        $response->assertJsonStructure([
            'data' => [
                'user',
                'access_token',
                'token_type',
                'role'
            ]
        ]);
    }

    /** @test */
    public function it_rejects_invalid_2fa_token()
    {
        // First login to get the 2FA requirement
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $userId = $loginResponse->json('data.user_id');

        // Generate and store a 2FA token
        $validToken = '123456';
        Cache::put('2fa_token_' . $userId, $validToken, 300);

        // Try with invalid token
        $response = $this->postJson('/api/verify-2fa', [
            'user_id' => $userId,
            'token' => '654321', // Invalid token
        ]);

        $response->assertStatus(401);
        $response->assertJson([
            'success' => false,
            'message' => 'Código de verificación incorrecto',
        ]);
    }

    /** @test */
    public function it_can_enable_2fa_for_user()
    {
        // Create a user without 2FA
        $persona2 = Persona::create([
            'nombres' => 'Test2',
            'apellidos' => 'User2',
            'correo' => 'test2@example.com',
        ]);

        $user2 = User::create([
            'name' => 'Test User 2',
            'email' => 'test2@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $persona2->id_persona,
            'email_verified_at' => now(),
        ]);

        Empleado::create([
            'cargo' => 'Empleado',
            'turno' => 'diurno',
            'sueldo' => 3000,
            'id_persona' => $persona2->id_persona,
        ]);

        // Login the user
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'test2@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $token = $loginResponse->json('data.access_token');

        // Enable 2FA
        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/enable-2fa');

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Autenticación de dos factores habilitada',
        ]);

        $this->assertDatabaseHas('autenticacion_multifactor', [
            'id_persona' => $persona2->id_persona,
        ]);
    }

    /** @test */
    public function it_can_disable_2fa_for_user()
    {
        // Login the user with 2FA
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $token = $loginResponse->json('data.access_token');

        // Disable 2FA
        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/disable-2fa');

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Autenticación de dos factores deshabilitada',
        ]);

        $this->assertDatabaseMissing('autenticacion_multifactor', [
            'id_persona' => $this->persona->id_persona,
        ]);
    }
}
