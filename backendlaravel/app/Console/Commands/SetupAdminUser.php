<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Models\Persona;
use App\Models\Rol;

class SetupAdminUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:setup-admin-user {email}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Set up an admin user with persona and role';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $email = $this->argument('email');

        // Find the user
        $user = User::where('email', $email)->first();
        if (!$user) {
            $this->error("User with email {$email} not found.");
            return;
        }

        // If user doesn't have a persona, create one
        if (!$user->id_persona) {
            // Check if a persona with this email already exists
            $existingPersona = Persona::where('correo', $email)->first();
            if ($existingPersona) {
                // Use existing persona
                $user->id_persona = $existingPersona->id_persona;
                $user->save();
                $persona = $existingPersona;
                $this->info("Using existing persona for user.");
            } else {
                // Create new persona
                $persona = Persona::create([
                    'nombres' => $user->name,
                    'apellidos' => 'Admin',
                    'correo' => $email,
                ]);

                $user->id_persona = $persona->id_persona;
                $user->save();

                $this->info("Created persona for user.");
            }
        } else {
            $persona = Persona::find($user->id_persona);
            $this->info("User already has a persona.");
        }

        // Check if user already has administrator role
        $existingAdminRole = Rol::where('id_persona', $persona->id_persona)
            ->where(function ($query) {
                $query->where('nombre', 'administrador')
                    ->orWhere('nombre', 'Administrador');
            })
            ->first();

        if (!$existingAdminRole) {
            // Check if there's already an admin role template in the database
            $adminRoleTemplate = Rol::where('nombre', 'Administrador')
                ->orWhere('nombre', 'administrador')
                ->first();

            if ($adminRoleTemplate) {
                // Check if a role entry already exists for this persona with the same name
                $roleExists = Rol::where('id_persona', $persona->id_persona)
                    ->where('nombre', $adminRoleTemplate->nombre)
                    ->exists();

                if (!$roleExists) {
                    // Create a new role entry for this persona based on the template
                    // Note: We don't specify the id_rol as it's auto-incremented
                    Rol::create([
                        'nombre' => $adminRoleTemplate->nombre,
                        'descripcion' => $adminRoleTemplate->descripcion,
                        'id_persona' => $persona->id_persona,
                    ]);
                    $this->info("Assigned administrator role to user.");
                } else {
                    $this->info("User already has administrator role assigned.");
                }
            } else {
                // Check if any role already exists for this persona
                $anyRole = Rol::where('id_persona', $persona->id_persona)->exists();

                if (!$anyRole) {
                    // Create administrator role from scratch
                    Rol::create([
                        'nombre' => 'administrador',
                        'descripcion' => 'Administrator role',
                        'id_persona' => $persona->id_persona,
                    ]);
                    $this->info("Created new administrator role for user.");
                } else {
                    $this->info("User already has a role assigned.");
                }
            }
        } else {
            $this->info("User already has administrator role.");
        }

        $this->info("Admin user setup completed successfully.");
    }
}
