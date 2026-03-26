<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AIChatController extends Controller
{
    public function chat(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:2000',
            'context' => 'nullable|string|max:2000',
        ]);

        $userMessage = $request->input('message');
        $emailContext = $request->input('context');
        $apiKey = config('services.groq.api_key');

        $contextBlock = $emailContext
            ? "Email context:\n{$emailContext}\n\n"
            : '';

        $response = Http::withoutVerifying()->withHeaders([
            'Authorization' => "Bearer {$apiKey}",
            'Content-Type'  => 'application/json',
        ])->timeout(30)->post('https://api.groq.com/openai/v1/chat/completions', [
            'model' => 'llama-3.3-70b-versatile',
            'messages' => [
                [
                    'role'    => 'system',
                    'content' => 'You are AO Mail\'s AI assistant. Help users with email management, drafting replies, summarizing emails, and scheduling. Be concise and helpful.',
                ],
                [
                    'role'    => 'user',
                    'content' => $contextBlock . $userMessage,
                ],
            ],
            'max_tokens'  => 300,
            'temperature' => 0.7,
        ]);

        if ($response->failed()) {
            return response()->json(['error' => 'AI service unavailable. Please try again.'], 503);
        }

        $data = $response->json();
        $aiText = $data['choices'][0]['message']['content'] ?? 'Sorry, I could not generate a response.';

        return response()->json(['reply' => trim($aiText)]);
    }
}
