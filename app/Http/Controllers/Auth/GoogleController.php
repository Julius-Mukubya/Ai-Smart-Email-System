<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GoogleController extends Controller
{
    // Redirect to Google OAuth
    public function redirect()
    {
        return Socialite::driver('google')
            ->scopes([
                'https://www.googleapis.com/auth/gmail.readonly',
                'https://www.googleapis.com/auth/gmail.send',
                'https://www.googleapis.com/auth/gmail.modify',
            ])
            ->with(['access_type' => 'offline', 'prompt' => 'consent'])
            ->redirect();
    }

    // Handle Google callback
    public function callback()
    {
        $googleUser = Socialite::driver('google')->user();

        $user = Auth::user();

        // Store tokens on the authenticated user
        $user->update([
            'google_id'                => $googleUser->getId(),
            'google_token'             => $googleUser->token,
            'google_refresh_token'     => $googleUser->refreshToken ?? $user->google_refresh_token,
            'google_token_expires_at'  => now()->addSeconds($googleUser->expiresIn ?? 3600),
        ]);

        return redirect()->route('dashboard')->with('success', 'Gmail connected successfully!');
    }

    // Disconnect Gmail
    public function disconnect()
    {
        Auth::user()->update([
            'google_id'               => null,
            'google_token'            => null,
            'google_refresh_token'    => null,
            'google_token_expires_at' => null,
        ]);

        return redirect()->route('dashboard')->with('success', 'Gmail disconnected.');
    }
}
