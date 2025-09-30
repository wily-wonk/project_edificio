<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use App\Models\Residente;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $persona;
    protected $empleado;
    protected $residente;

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
    }

    /** @test */
    public function it_can_register_a_new_user()
    {
        $response = $this->postJson('/api/register', [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'empleado',
            'nombres' => 'New',
            'apellidos' => 'User',
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'message' => 'Usuario registrado exitosamente. Por favor, verifica tu correo electrónico.',
        ]);

        $this->assertDatabaseHas('users', [
            'email' => 'newuser@example.com',
        ]);

        $this->assertDatabaseHas('personas', [
            'correo' => 'newuser@example.com',
        ]);
    }

    /** @test */
    public function it_can_login_a_user_with_correct_credentials()
    {
        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Login exitoso',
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
    public function it_cannot_login_with_incorrect_credentials()
    {
        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'wrongpassword',
            'role' => 'empleado',
        ]);

        $response->assertStatus(401);
        $response->assertJson([
            'success' => false,
            'message' => 'Credenciales incorrectas',
        ]);
    }

    /** @test */
    public function it_cannot_login_with_wrong_role()
    {
        // Create a resident persona and user
        $residentPersona = Persona::create([
            'nombres' => 'Resident',
            'apellidos' => 'User',
            'correo' => 'resident@example.com',
        ]);

        $residentUser = User::create([
            'name' => 'Resident User',
            'email' => 'resident@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $residentPersona->id_persona,
        ]);

        // Create a resident (not an employee)
        $resident = Residente::create([
            'id_departamento' => 1, // Assuming department 1 exists
            'id_persona' => $residentPersona->id_persona,
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'resident@example.com',
            'password' => 'password123',
            'role' => 'empleado', // Trying to login as employee but is resident
        ]);

        $response->assertStatus(403);
        $response->assertJson([
            'success' => false,
            'message' => 'No tienes permiso para acceder con este rol.',
        ]);
    }

    /** @test */
    public function it_can_logout_a_user()
    {
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $token = $loginResponse->json('data.access_token');

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/logout');

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Logout exitoso',
        ]);
    }

    /** @test */
    public function it_can_request_password_reset()
    {
        // First verify the email (required for password reset)
        DB::table('email_verification_tokens')->updateOrInsert(
            ['email' => $this->user->email],
            [
                'email' => $this->user->email,
                'token' => Hash::make('verified'),
                'created_at' => now()
            ]
        );

        $this->user->email_verified_at = now();
        $this->user->save();

        $response = $this->postJson('/api/forgot-password', [
            'email' => 'test@example.com',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Instrucciones para restablecer la contraseña enviadas a su correo',
        ]);
    }

    /** @test */
    public function it_can_reset_password()
    {
        // First verify the email
        DB::table('email_verification_tokens')->updateOrInsert(
            ['email' => $this->user->email],
            [
                'email' => $this->user->email,
                'token' => Hash::make('verified'),
                'created_at' => now()
            ]
        );

        $this->user->email_verified_at = now();
        $this->user->save();

        // Request password reset to create token
        $this->postJson('/api/forgot-password', [
            'email' => 'test@example.com',
        ]);

        // Get the token from the database
        $passwordReset = DB::table('password_reset_tokens')
            ->where('email', 'test@example.com')
            ->first();

        $token = $passwordReset->token;

        $response = $this->postJson('/api/reset-password', [
            'email' => 'test@example.com',
            'token' => $token,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Contraseña restablecida exitosamente',
        ]);

        // Verify the password was actually changed
        $this->assertTrue(Hash::check('newpassword123', $this->user->fresh()->password));
    }

    /** @test */
    public function it_prevents_unverified_users_from_logging_in()
    {
        // Create an unverified user
        $unverifiedPersona = Persona::create([
            'nombres' => 'Unverified',
            'apellidos' => 'User',
            'correo' => 'unverified@example.com',
        ]);

        $unverifiedUser = User::create([
            'name' => 'Unverified User',
            'email' => 'unverified@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $unverifiedPersona->id_persona,
        ]);

        Empleado::create([
            'cargo' => 'Empleado',
            'turno' => 'diurno',
            'sueldo' => 3000,
            'id_persona' => $unverifiedPersona->id_persona,
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'unverified@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $response->assertStatus(403);
        $response->assertJson([
            'success' => false,
            'message' => 'Por favor, verifica tu dirección de correo electrónico antes de iniciar sesión.',
        ]);
    }

    /** @test */
    public function it_implements_rate_limiting_for_login_attempts()
    {
        // Attempt to login with wrong password multiple times
        for ($i = 0; $i < 6; $i++) {
            $response = $this->postJson('/api/login', [
                'email' => 'test@example.com',
                'password' => 'wrongpassword',
                'role' => 'empleado',
            ]);
        }

        // The last attempt should be rate limited
        $response->assertStatus(429);
        $response->assertJson([
            'success' => false,
            'message' => 'Demasiados intentos de inicio de sesión. Cuenta bloqueada temporalmente. Por favor, inténtelo de nuevo en 59 segundos.',
        ]);
    }
}
