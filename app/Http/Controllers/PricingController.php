<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PricingController extends Controller
{
    public function index()
    {
        return Inertia::render('Pricing', [
            'currentPlan' => Auth::user()?->plan ?? 'free',
        ]);
    }

    public function select(Request $request)
    {
        $request->validate([
            'plan' => 'required|in:free,pro,business,enterprise',
        ]);

        $user = Auth::user();
        $plan = $request->plan;

        // Free plan — just save and redirect to dashboard
        if ($plan === 'free') {
            $user->update(['plan' => 'free', 'plan_selected_at' => now()]);
            return redirect()->route('dashboard');
        }

        // Paid plans — save plan and redirect to dashboard
        // (Stripe integration can be added here later)
        $user->update(['plan' => $plan, 'plan_selected_at' => now()]);
        return redirect()->route('dashboard');
    }
}
