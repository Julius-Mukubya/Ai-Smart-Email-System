<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AIChatController;
use App\Http\Controllers\GmailController;
use App\Http\Controllers\Auth\GoogleController;

use App\Http\Controllers\PricingController;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Google OAuth (must be auth'd to connect Gmail)
Route::middleware('auth')->group(function () {
    Route::get('/auth/google', [GoogleController::class, 'redirect'])->name('google.redirect');
    Route::get('/auth/google/callback', [GoogleController::class, 'callback'])->name('google.callback');
    Route::post('/auth/google/disconnect', [GoogleController::class, 'disconnect'])->name('google.disconnect');
});

// Protected app routes
Route::middleware(['auth'])->group(function () {
    Route::get('/pricing', [PricingController::class, 'index'])->name('pricing');
    Route::post('/pricing/select', [PricingController::class, 'select'])->name('pricing.select');

    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::post('/ai/chat', [AIChatController::class, 'chat'])->name('ai.chat');

    // Gmail API routes
    Route::get('/gmail/contacts', [GmailController::class, 'contacts'])->name('gmail.contacts');
    Route::get('/gmail/status', [GmailController::class, 'status'])->name('gmail.status');
    Route::get('/gmail/emails', [GmailController::class, 'index'])->name('gmail.emails');
    Route::get('/gmail/emails/{id}', [GmailController::class, 'show'])->name('gmail.show');
    Route::post('/gmail/send', [GmailController::class, 'send'])->name('gmail.send');
    Route::post('/gmail/emails/{id}/action', [GmailController::class, 'action'])->name('gmail.action');

    Route::get('/profile', [\App\Http\Controllers\ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [\App\Http\Controllers\ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [\App\Http\Controllers\ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
