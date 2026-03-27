# Design Document: AO Mail SaaS Platform

## Overview

AO Mail is a Laravel 12 + Inertia.js + React 19 + Tailwind CSS 4 application. This design transforms the existing UI prototype into a fully operational SaaS product. The architecture follows a server-driven approach: Laravel handles all business logic, authentication, billing, and email sync; Inertia.js bridges the server and React frontend without a separate API layer; React renders the UI with shared props from the server.

Key external dependencies:
- **Stripe** — subscription billing via `laravel/cashier-stripe`
- **Laravel Socialite** — Google and Microsoft OAuth
- **Webklex/laravel-imap** — IMAP email fetching
- **Symfony Mailer** — SMTP sending (built into Laravel)
- **Groq API** — existing AI assistant (unchanged)

---

## Architecture

```mermaid
graph TD
    Browser["Browser (React + Inertia)"]
    Laravel["Laravel 12 Application"]
    DB[(SQLite / MySQL)]
    Stripe["Stripe API"]
    Groq["Groq API"]
    Gmail["Gmail OAuth / IMAP"]
    Outlook["Outlook OAuth / IMAP"]
    Queue["Laravel Queue (database driver)"]

    Browser -->|Inertia requests| Laravel
    Laravel -->|Eloquent ORM| DB
    Laravel -->|Cashier| Stripe
    Stripe -->|Webhooks| Laravel
    Laravel -->|HTTP| Groq
    Laravel -->|OAuth / IMAP / SMTP| Gmail
    Laravel -->|OAuth / IMAP / SMTP| Outlook
    Laravel -->|Dispatch jobs| Queue
    Queue -->|Email sync jobs| Gmail
    Queue -->|Email sync jobs| Outlook
```

### Request Lifecycle

1. Browser sends an Inertia request (full page load or XHR).
2. Laravel middleware stack: `HandleInertiaRequests` → `Auth` → `VerifyEmail` → `FeatureGate`.
3. Controller resolves data, returns `Inertia::render('Page', $props)`.
4. React renders the page component with the provided props.
5. Background jobs (email sync, webhook processing) run via the database queue.

---

## Components and Interfaces

### Backend Components

| Component | Class / Namespace | Responsibility |
|---|---|---|
| AuthController | `App\Http\Controllers\Auth\` | Registration, login, logout, password reset |
| SocialAuthController | `App\Http\Controllers\Auth\SocialAuthController` | Google/Microsoft OAuth callbacks |
| OnboardingController | `App\Http\Controllers\OnboardingController` | Onboarding step management |
| SubscriptionController | `App\Http\Controllers\SubscriptionController` | Plan selection, Stripe checkout, billing portal |
| WebhookController | `App\Http\Controllers\WebhookController` | Stripe webhook ingestion |
| EmailAccountController | `App\Http\Controllers\EmailAccountController` | Connect/disconnect email accounts |
| EmailController | `App\Http\Controllers\EmailController` | List, view, send, move emails |
| AIChatController | `App\Http\Controllers\AIChatController` | AI queries (existing, extended with gating) |
| OrganizationController | `App\Http\Controllers\OrganizationController` | Create org, manage members, seats |
| LandingController | `App\Http\Controllers\LandingController` | Public marketing page |
| FeatureGate | `App\Services\FeatureGate` | Centralized plan limit enforcement |
| EmailSyncService | `App\Services\EmailSyncService` | Orchestrates IMAP fetch and OAuth sync |
| EncryptionService | `App\Services\EncryptionService` | AES-256 encrypt/decrypt for credentials |

### Frontend Pages (Inertia)

| Page | Path | Description |
|---|---|---|
| Landing | `Pages/Landing.jsx` | Public marketing page |
| Register | `Pages/Auth/Register.jsx` | Registration form |
| Login | `Pages/Auth/Login.jsx` | Login form |
| VerifyEmail | `Pages/Auth/VerifyEmail.jsx` | Email verification notice |
| ForgotPassword | `Pages/Auth/ForgotPassword.jsx` | Password reset request |
| ResetPassword | `Pages/Auth/ResetPassword.jsx` | New password form |
| Onboarding | `Pages/Onboarding.jsx` | Multi-step onboarding wizard |
| Dashboard | `Pages/Dashboard.jsx` | Main email workspace (existing) |
| Settings | `Pages/Settings.jsx` | Account, billing, email accounts |
| Organization | `Pages/Organization.jsx` | Team management (Business plan) |

### Middleware

| Middleware | Purpose |
|---|---|
| `auth` | Require authentication |
| `verified` | Require email verification |
| `onboarded` | Redirect to onboarding if incomplete |
| `FeatureGateMiddleware` | Block routes by plan entitlement |

---

## Data Models

### users
```
id, name, email, email_verified_at, password, 
onboarding_completed_at, onboarding_step,
stripe_id, pm_type, pm_last_four, trial_ends_at,
ai_queries_used_this_month, ai_queries_reset_at,
organization_id, organization_role (admin|member|null),
remember_token, created_at, updated_at
```

### subscriptions (managed by Cashier)
```
id, user_id, type, stripe_id, stripe_status, stripe_price,
quantity, trial_ends_at, ends_at, created_at, updated_at
```

### subscription_items (managed by Cashier)
```
id, subscription_id, stripe_id, stripe_product, stripe_price,
quantity, created_at, updated_at
```

### organizations
```
id, name, owner_id (FK users), stripe_subscription_id,
seats_purchased, created_at, updated_at
```

### organization_invitations
```
id, organization_id, email, token (unique), 
accepted_at, expires_at, created_at, updated_at
```

### email_accounts
```
id, user_id, provider (gmail|outlook|imap),
email_address, display_name,
oauth_access_token (encrypted), oauth_refresh_token (encrypted),
imap_host, imap_port, imap_username,
imap_password (encrypted), smtp_host, smtp_port,
last_synced_at, is_active, created_at, updated_at
```

### emails
```
id, email_account_id, user_id,
message_id (remote UID), thread_id,
folder (inbox|sent|drafts|archive|trash|starred),
from_address, from_name, to_addresses (JSON),
cc_addresses (JSON), bcc_addresses (JSON),
subject, body_html, body_text, snippet,
is_read, is_starred, is_flagged,
ai_category (important|informative|useless|null),
ai_summary (text|null),
received_at, created_at, updated_at
```

### email_attachments
```
id, email_id, filename, mime_type, size_bytes,
storage_path, created_at, updated_at
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

