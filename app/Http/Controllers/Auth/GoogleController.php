<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use GuzzleHttp\Client;

class GoogleController extends Controller
{
    private function socialiteDriver()
    {
        // Disable SSL verification for local dev (Avast intercepts SSL)
        return Socialite::driver('google')->setHttpClient(
            new Client(['verify' => false])
        );
    }

    // Redirect to Google OAuth
    public function redirect()
    {
        session(['google_oauth_user_id' => Auth::id()]);
        session()->save();

        return $this->socialiteDriver()
            ->stateless()
            ->scopes([
                'https://www.googleapis.com/auth/gmail.readonly',
                'https://www.googleapis.com/auth/gmail.send',
                'https://www.googleapis.com/auth/gmail.modify',
                'https://www.googleapis.com/auth/contacts.readonly',
            ])
            ->with(['access_type' => 'offline', 'prompt' => 'consent'])
            ->redirect();
    }

    // Handle Google callback
    public function callback()
    {
        try {
            $googleUser = $this->socialiteDriver()->stateless()->user();
        } catch (\Exception $e) {
            \Log::error('Google OAuth callback error: ' . $e->getMessage());
            return redirect()->route('login')->withErrors(['google' => 'Google authentication failed: ' . $e->getMessage()]);
        }

        // Try session first, then Auth::user(), then match by email
        $userId = session('google_oauth_user_id');
        $user = $userId
            ? User::find($userId)
            : Auth::user();

        if (!$user) {
            $user = User::where('google_id', $googleUser->getId())
                ->orWhere('email', $googleUser->getEmail())
                ->first();
        }

        if (!$user) {
            return redirect()->route('login')->withErrors(['google' => 'Could not match your Google account. Please log in first.']);
        }

        $user->update([
            'google_id'               => $googleUser->getId(),
            'google_token'            => $googleUser->token,
            'google_refresh_token'    => $googleUser->refreshToken ?? $user->google_refresh_token,
            'google_token_expires_at' => now()->addSeconds($googleUser->expiresIn ?? 3600),
        ]);

        // Re-login the user in case session was lost
        Auth::login($user, true);
        session()->forget('google_oauth_user_id');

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
