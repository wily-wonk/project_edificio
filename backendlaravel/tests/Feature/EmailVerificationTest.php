<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class EmailVerificationTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $persona;
    protected $empleado;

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
    public function it_can_verify_email()
    {
        // Create verification token
        $verificationToken = Str::random(60);

        DB::table('email_verification_tokens')->updateOrInsert(
            ['email' => $this->user->email],
            [
                'email' => $this->user->email,
                'token' => Hash::make($verificationToken),
                'created_at' => now()
            ]
        );

        $response = $this->postJson('/api/email/verify', [
            'email' => 'test@example.com',
            'token' => $verificationToken,
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Correo electrónico verificado exitosamente',
        ]);

        // Check that user is now verified
        $this->assertNotNull($this->user->fresh()->email_verified_at);
    }

    /** @test */
    public function it_cannot_verify_with_invalid_token()
    {
        // Create verification token
        $verificationToken = Str::random(60);

        DB::table('email_verification_tokens')->updateOrInsert(
            ['email' => $this->user->email],
            [
                'email' => $this->user->email,
                'token' => Hash::make($verificationToken),
                'created_at' => now()
            ]
        );

        $response = $this->postJson('/api/email/verify', [
            'email' => 'test@example.com',
            'token' => 'invalid-token',
        ]);

        $response->assertStatus(422);
        $response->assertJson([
            'success' => false,
            'message' => 'Token de verificación inválido o expirado',
        ]);
    }

    /** @test */
    public function it_can_resend_verification_email()
    {
        $response = $this->postJson('/api/email/resend', [
            'email' => 'test@example.com',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Correo de verificación reenviado exitosamente',
        ]);
    }
}
