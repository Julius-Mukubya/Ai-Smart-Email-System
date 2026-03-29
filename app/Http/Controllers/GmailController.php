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
        try {
            $user = Auth::user();

            if (!$user->google_token) {
                return response()->json(['error' => 'Gmail not connected', 'connected' => false], 403);
            }

            $folder = $request->get('folder', 'inbox');
            $emails = $this->gmail()->getEmails($folder);

            return response()->json(['emails' => $emails, 'connected' => true]);
        } catch (\Exception $e) {
            \Log::error('Gmail index error: ' . $e->getMessage());
            return response()->json(['emails' => [], 'connected' => true, 'error' => $e->getMessage()]);
        }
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
            'to'      => 'required|string|max:500',
            'subject' => 'required|string|max:500',
            'body'    => 'required|string',
        ]);

        $user = Auth::user();

        if (!$user->google_token) {
            return response()->json(['error' => 'Gmail not connected'], 403);
        }

        // Extract plain email if "Name <email>" format
        $to = $request->to;
        if (preg_match('/<([^>]+)>/', $to, $m)) {
            $to = $m[1];
        }

        try {
            $sent = $this->gmail()->sendEmail(trim($to), $request->subject, $request->body);
        } catch (\Exception $e) {
            \Log::error('Send error: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to send: ' . $e->getMessage()], 500);
        }

        if (!$sent) {
            return response()->json(['error' => 'Failed to send email'], 500);
        }

        return response()->json(['success' => true]);
    }

    // GET /gmail/contacts?q=search
    public function contacts(Request $request)
    {
        try {
            $user = Auth::user();
            if (!$user->google_token) {
                return response()->json(['contacts' => []]);
            }

            $query = $request->get('q', '');
            if (strlen($query) < 2) {
                return response()->json(['contacts' => []]);
            }

            $contacts = $this->gmail()->searchContacts($query);
            return response()->json(['contacts' => $contacts]);
        } catch (\Exception $e) {
            \Log::error('Contacts error: ' . $e->getMessage());
            return response()->json(['contacts' => []]);
        }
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
