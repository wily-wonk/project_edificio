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

class RoleBasedAccessTest extends TestCase
{
    use RefreshDatabase;

    protected $adminUser;
    protected $employeeUser;
    protected $residentUser;

    protected function setUp(): void
    {
        parent::setUp();

        // Create admin user
        $adminPersona = Persona::create([
            'nombres' => 'Admin',
            'apellidos' => 'User',
            'correo' => 'admin@example.com',
        ]);

        $this->adminUser = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $adminPersona->id_persona,
            'email_verified_at' => now(),
        ]);

        // Create employee
        $employeePersona = Persona::create([
            'nombres' => 'Employee',
            'apellidos' => 'User',
            'correo' => 'employee@example.com',
        ]);

        $this->employeeUser = User::create([
            'name' => 'Employee User',
            'email' => 'employee@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $employeePersona->id_persona,
            'email_verified_at' => now(),
        ]);

        $employee = Empleado::create([
            'cargo' => 'Empleado',
            'turno' => 'diurno',
            'sueldo' => 3000,
            'id_persona' => $employeePersona->id_persona,
        ]);

        // Create resident
        $residentPersona = Persona::create([
            'nombres' => 'Resident',
            'apellidos' => 'User',
            'correo' => 'resident@example.com',
        ]);

        $this->residentUser = User::create([
            'name' => 'Resident User',
            'email' => 'resident@example.com',
            'password' => Hash::make('password123'),
            'id_persona' => $residentPersona->id_persona,
            'email_verified_at' => now(),
        ]);

        $resident = Residente::create([
            'id_departamento' => 1, // Assuming department 1 exists
            'id_persona' => $residentPersona->id_persona,
        ]);
    }

    /** @test */
    public function it_allows_admin_to_access_protected_routes()
    {
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'password123',
            'role' => 'administrador',
        ]);

        $token = $loginResponse->json('data.access_token');

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/me');

        $response->assertStatus(200);
    }

    /** @test */
    public function it_allows_employee_to_access_protected_routes()
    {
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'employee@example.com',
            'password' => 'password123',
            'role' => 'empleado',
        ]);

        $token = $loginResponse->json('data.access_token');

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/me');

        $response->assertStatus(200);
    }

    /** @test */
    public function it_allows_resident_to_access_protected_routes()
    {
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'resident@example.com',
            'password' => 'password123',
            'role' => 'residente',
        ]);

        $token = $loginResponse->json('data.access_token');

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/me');

        $response->assertStatus(200);
    }

    /** @test */
    public function it_prevents_access_without_token()
    {
        $response = $this->getJson('/api/me');

        $response->assertStatus(401);
    }

    /** @test */
    public function it_prevents_access_with_invalid_token()
    {
        $response = $this->withHeader('Authorization', 'Bearer invalid-token')
            ->getJson('/api/me');

        $response->assertStatus(401);
    }
}
