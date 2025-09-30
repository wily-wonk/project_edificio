<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;

class DatabaseTokenTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function test_token_is_saved_in_database()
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

        // Create a token using Sanctum's built-in method
        $newToken = $user->createToken('test-token', ['*'], now()->addDays(7));

        // Check that the token was saved in the database
        $this->assertDatabaseHas('personal_access_tokens', [
            'name' => 'test-token',
            'tokenable_id' => $user->id,
            'tokenable_type' => get_class($user),
        ]);

        // Check that we can find the token
        $accessToken = PersonalAccessToken::findToken($newToken->plainTextToken);
        $this->assertNotNull($accessToken);

        // Check that the token is valid by attempting to authenticate with it
        // This is the proper way to test token validity instead of calling protected methods
        $authenticatedUser = $accessToken->tokenable;
        $this->assertNotNull($authenticatedUser);
        $this->assertEquals($user->id, $authenticatedUser->id);

        // Test that the token can be used for authentication
        $response = $this->withHeader('Authorization', 'Bearer ' . $newToken->plainTextToken)
            ->getJson('/api/user');

        $response->assertStatus(200);
    }
}
