<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Http;

class GmailService
{
    protected string $baseUrl = 'https://gmail.googleapis.com/gmail/v1/users/me';
    protected User $user;

    protected static $tokenCache = [];

    public function __construct(User $user)
    {
        $this->user = $user;
        $this->refreshTokenIfNeeded();
    }

    // Refresh access token if expired or expiring within 5 minutes
    protected function refreshTokenIfNeeded(): void
    {
        if (!$this->user->google_refresh_token) return;

        $expiresAt = $this->user->google_token_expires_at;
        // Only refresh if expired or expiring in next 2 minutes
        $needsRefresh = !$expiresAt || now()->addMinutes(2)->gte($expiresAt);

        if (!$needsRefresh) return;

        $response = Http::withoutVerifying()->post('https://oauth2.googleapis.com/token', [
            'client_id'     => config('services.google.client_id'),
            'client_secret' => config('services.google.client_secret'),
            'refresh_token' => $this->user->google_refresh_token,
            'grant_type'    => 'refresh_token',
        ]);

        if ($response->successful()) {
            $this->user->update([
                'google_token'            => $response->json('access_token'),
                'google_token_expires_at' => now()->addSeconds($response->json('expires_in', 3600)),
            ]);
        }
    }

    protected function headers(): array
    {
        return ['Authorization' => 'Bearer ' . $this->user->google_token];
    }

    // Fetch list of emails from a folder
    public function getEmails(string $folder = 'INBOX', int $maxResults = 20): array
    {
        $labelMap = [
            'inbox'   => 'INBOX',
            'sent'    => 'SENT',
            'drafts'  => 'DRAFT',
            'trash'   => 'TRASH',
            'starred' => 'STARRED',
        ];

        $label = $labelMap[strtolower($folder)] ?? 'INBOX';

        $listRes = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->get("{$this->baseUrl}/messages", [
                'labelIds'   => $label,
                'maxResults' => $maxResults,
            ]);

        if ($listRes->failed()) return [];

        $messages = $listRes->json('messages', []);
        $emails = [];

        foreach (array_slice($messages, 0, $maxResults) as $msg) {
            $detail = Http::withoutVerifying()
                ->withHeaders($this->headers())
                ->get("{$this->baseUrl}/messages/{$msg['id']}", [
                    'format' => 'full',
                ]);

            if ($detail->failed()) continue;

            $emails[] = $this->parseMessage($detail->json(), true);
        }

        return $emails;
    }

    // Get full email body
    public function getMessage(string $messageId): array
    {
        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->get("{$this->baseUrl}/messages/{$messageId}", ['format' => 'full']);

        if ($res->failed()) return [];

        return $this->parseMessage($res->json(), true);
    }
    public function sendEmail(string $to, string $subject, string $body): bool
    {
        $raw = $this->buildRawEmail($to, $subject, $body);

        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->post("{$this->baseUrl}/messages/send", ['raw' => $raw]);

        return $res->successful();
    }

    // Search contacts via Gmail People API
    public function searchContacts(string $query): array
    {
        // Try People API first
        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->get('https://people.googleapis.com/v1/people:searchContacts', [
                'query'    => $query,
                'pageSize' => 8,
                'readMask' => 'names,emailAddresses',
            ]);

        if ($res->successful()) {
            $results = [];
            foreach ($res->json('results', []) as $result) {
                $person = $result['person'] ?? [];
                $name   = $person['names'][0]['displayName'] ?? '';
                foreach ($person['emailAddresses'] ?? [] as $emailObj) {
                    $email = $emailObj['value'] ?? '';
                    if ($email) $results[] = ['name' => $name, 'email' => $email];
                }
            }
            if (!empty($results)) return array_slice($results, 0, 8);
        }

        // Fallback: extract from recent sent + inbox emails
        return $this->searchContactsFromMessages($query);
    }

    protected function searchContactsFromMessages(string $query): array
    {
        $seen    = [];
        $results = [];

        foreach (['SENT', 'INBOX'] as $label) {
            $listRes = Http::withoutVerifying()
                ->withHeaders($this->headers())
                ->get("{$this->baseUrl}/messages", ['labelIds' => $label, 'maxResults' => 50]);

            if ($listRes->failed()) continue;

            foreach ($listRes->json('messages', []) as $msg) {
                if (count($results) >= 8) break 2;

                $detail = Http::withoutVerifying()
                    ->withHeaders($this->headers())
                    ->get("{$this->baseUrl}/messages/{$msg['id']}", [
                        'format'          => 'metadata',
                        'metadataHeaders' => ['From', 'To'],
                    ]);

                if ($detail->failed()) continue;

                $headers = collect($detail->json('payload.headers', []));

                foreach (['From', 'To'] as $headerName) {
                    $value = $headers->firstWhere('name', $headerName)['value'] ?? '';
                    if (!$value) continue;

                    // Parse all addresses in the header
                    preg_match_all('/(?:"?([^"<,\n]+)"?\s*)?<([^>]+)>|([^\s,<>"]+@[^\s,<>"]+)/', $value, $matches, PREG_SET_ORDER);

                    foreach ($matches as $match) {
                        $name  = trim($match[1] ?? '', " \t\n\r\"");
                        $email = trim($match[2] ?? $match[3] ?? '');

                        if (!$email || isset($seen[$email])) continue;
                        if (stripos($email, $query) === false && stripos($name, $query) === false) continue;

                        $seen[$email] = true;
                        $results[] = ['name' => $name, 'email' => $email];
                    }
                }
            }
        }

        return array_slice($results, 0, 8);
    }
    public function modifyLabels(string $messageId, array $addLabels = [], array $removeLabels = []): bool
    {
        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->post("{$this->baseUrl}/messages/{$messageId}/modify", [
                'addLabelIds'    => $addLabels,
                'removeLabelIds' => $removeLabels,
            ]);

        return $res->successful();
    }

    public function archive(string $messageId): bool
    {
        return $this->modifyLabels($messageId, [], ['INBOX']);
    }

    public function trash(string $messageId): bool
    {
        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->post("{$this->baseUrl}/messages/{$messageId}/trash");
        return $res->successful();
    }

    public function untrash(string $messageId): bool
    {
        $res = Http::withoutVerifying()
            ->withHeaders($this->headers())
            ->post("{$this->baseUrl}/messages/{$messageId}/untrash");
        return $res->successful();
    }

    public function markSpam(string $messageId): bool
    {
        return $this->modifyLabels($messageId, ['SPAM'], ['INBOX']);
    }

    public function star(string $messageId): bool
    {
        return $this->modifyLabels($messageId, ['STARRED'], []);
    }

    public function unstar(string $messageId): bool
    {
        return $this->modifyLabels($messageId, [], ['STARRED']);
    }

    public function markRead(string $messageId): bool
    {
        return $this->modifyLabels($messageId, [], ['UNREAD']);
    }

    public function markUnread(string $messageId): bool
    {
        return $this->modifyLabels($messageId, ['UNREAD'], []);
    }
    protected function parseMessage(array $msg, bool $withBody = false): array
    {
        $headers = collect($msg['payload']['headers'] ?? []);

        $from    = $headers->firstWhere('name', 'From')['value'] ?? '';
        $subject = $headers->firstWhere('name', 'Subject')['value'] ?? '(no subject)';
        $date    = $headers->firstWhere('name', 'Date')['value'] ?? '';

        // Parse sender name and email
        preg_match('/^(.*?)\s*<(.+?)>$/', $from, $matches);
        $senderName  = trim($matches[1] ?? $from, '"');
        $senderEmail = $matches[2] ?? $from;

        $body     = ['html' => '', 'plain' => ''];
        if ($withBody) {
            $body = $this->extractBody($msg['payload'] ?? []);
        }

        $labelIds = $msg['labelIds'] ?? [];

        return [
            'id'            => $msg['id'],
            'threadId'      => $msg['threadId'] ?? null,
            'sender'        => ['name' => $senderName, 'email' => $senderEmail, 'avatar' => null],
            'subject'       => $subject,
            'preview'       => $msg['snippet'] ?? '',
            'body'          => $body['plain'],
            'bodyHtml'      => $body['html'],
            'time'          => $this->formatDate($date),
            'isRead'        => !in_array('UNREAD', $labelIds),
            'isStarred'     => in_array('STARRED', $labelIds),
            'hasAttachment' => isset($msg['payload']['parts']) && collect($msg['payload']['parts'])
                ->contains(fn($p) => isset($p['filename']) && $p['filename'] !== ''),
        ];
    }

    protected function extractBody(array $payload): array
    {
        $html  = '';
        $plain = '';

        $this->walkMimeParts($payload, $html, $plain);

        return [
            'html'  => $html,
            'plain' => $plain,
        ];
    }

    protected function walkMimeParts(array $part, string &$html, string &$plain): void
    {
        $mimeType = $part['mimeType'] ?? '';
        $data     = $part['body']['data'] ?? '';

        if ($mimeType === 'text/html' && $data) {
            $html = base64_decode(strtr($data, '-_', '+/'));
            return;
        }

        if ($mimeType === 'text/plain' && $data && !$html) {
            $plain = base64_decode(strtr($data, '-_', '+/'));
            return;
        }

        // Recurse into multipart
        foreach ($part['parts'] ?? [] as $subPart) {
            $this->walkMimeParts($subPart, $html, $plain);
        }
    }

    protected function buildRawEmail(string $to, string $subject, string $body): string
    {
        $from = $this->user->email;
        $message = "From: {$from}\r\nTo: {$to}\r\nSubject: {$subject}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n{$body}";
        return rtrim(strtr(base64_encode($message), '+/', '-_'), '=');
    }

    protected function formatDate(string $date): string
    {
        try {
            return \Carbon\Carbon::parse($date)->diffForHumans();
        } catch (\Exception $e) {
            return $date;
        }
    }
}
