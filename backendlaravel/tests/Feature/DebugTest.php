<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use Illuminate\Support\Facades\Hash;

class DebugTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function debug_user_role()
    {
        // Create a persona
        $persona = Persona::create([
            'nombres' => 'Test',
            'apellidos' => 'User',
            'correo' => 'test@example.com',
        ]);

        // Create a user
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $persona->id_persona,
        ]);

        // Create an employee
        $empleado = Empleado::create([
            'cargo' => 'Administrador',
            'turno' => 'diurno',
            'sueldo' => 5000,
            'id_persona' => $persona->id_persona,
        ]);

        // Verify email
        $user->email_verified_at = now();
        $user->save();

        // Debug: Check relationships
        $user = $user->fresh();
        $this->assertNotNull($user->empleado);
        $this->assertNotNull($user->empleado()->first());

        // Test login
        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $response->dump();
        $response->assertStatus(200);
    }
}
