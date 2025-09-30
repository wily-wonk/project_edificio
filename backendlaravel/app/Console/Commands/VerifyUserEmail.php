<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Carbon\Carbon;

class VerifyUserEmail extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:verify-user-email {email}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Verify a user\'s email address';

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

        // Check if already verified
        if (!is_null($user->email_verified_at)) {
            $this->info("User's email is already verified.");
            return;
        }

        // Verify the email
        $user->email_verified_at = Carbon::now();
        $user->save();

        $this->info("User's email verified successfully.");
    }
}
