<?php

namespace App\Http\Controllers;

use App\Services\GmailService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class GmailController extends Controller
{
    protected function gmail(): GmailService
    {
        return new GmailService(Auth::user());
    }

    // GET /gmail/emails?folder=inbox
    public function index(Request $request)
    {
        $user = Auth::user();

        if (!$user->google_token) {
            return response()->json(['error' => 'Gmail not connected', 'connected' => false], 403);
        }

        $folder  = $request->get('folder', 'inbox');
        $emails  = $this->gmail()->getEmails($folder);

        return response()->json(['emails' => $emails, 'connected' => true]);
    }

    // GET /gmail/emails/{id}
    public function show(string $id)
    {
        $user = Auth::user();

        if (!$user->google_token) {
            return response()->json(['error' => 'Gmail not connected'], 403);
        }

        $email = $this->gmail()->getMessage($id);
        return response()->json(['email' => $email]);
    }

    // POST /gmail/send
    public function send(Request $request)
    {
        $request->validate([
            'to'      => 'required|email',
            'subject' => 'required|string|max:500',
            'body'    => 'required|string',
        ]);

        $user = Auth::user();

        if (!$user->google_token) {
            return response()->json(['error' => 'Gmail not connected'], 403);
        }

        $sent = $this->gmail()->sendEmail(
            $request->to,
            $request->subject,
            $request->body
        );

        if (!$sent) {
            return response()->json(['error' => 'Failed to send email'], 500);
        }

        return response()->json(['success' => true]);
    }

    // GET /gmail/status
    public function status()
    {
        $user = Auth::user();
        return response()->json([
            'connected' => !empty($user->google_token),
            'email'     => $user->email,
        ]);
    }

    // POST /gmail/emails/{id}/action
    public function action(Request $request, string $id)
    {
        $request->validate(['action' => 'required|string']);

        $user = Auth::user();
        if (!$user->google_token) {
            return response()->json(['error' => 'Gmail not connected'], 403);
        }

        $gmail = $this->gmail();
        $result = match($request->action) {
            'archive'     => $gmail->archive($id),
            'trash'       => $gmail->trash($id),
            'untrash'     => $gmail->untrash($id),
            'spam'        => $gmail->markSpam($id),
            'star'        => $gmail->star($id),
            'unstar'      => $gmail->unstar($id),
            'read'        => $gmail->markRead($id),
            'unread'      => $gmail->markUnread($id),
            default       => false,
        };

        if (!$result) {
            return response()->json(['error' => 'Action failed'], 500);
        }

        return response()->json(['success' => true]);
    }
}
