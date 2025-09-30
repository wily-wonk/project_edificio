<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create default admin user
        User::create([
            'name' => 'Administrador',
            'email' => 'admin@edificio.com',
            'password' => Hash::make('admin123'),
        ]);

        // Create test user
        User::create([
            'name' => 'Usuario Test',
            'email' => 'test@edificio.com',
            'password' => Hash::make('test123'),
        ]);
    }
}
