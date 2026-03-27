# Requirements Document

## Introduction

AO Mail is an AI-powered email management SaaS platform targeting both individuals and businesses. The platform transforms the existing UI prototype into a fully functional product with real email integration, tiered subscription plans, Stripe-based billing, multi-user business accounts, and a polished onboarding and marketing experience. The system is built on Laravel 12, Inertia.js, React 19, and Tailwind CSS 4.

## Glossary

- **System**: The AO Mail SaaS platform
- **User**: Any authenticated individual account holder
- **Admin**: A business account member with administrative privileges
- **Member**: A business account member without administrative privileges
- **Organization**: A business account that groups multiple Users under one subscription
- **Plan**: A subscription tier (Free, Pro, Business)
- **Seat**: A licensed slot for one User within an Organization's Business plan
- **AI_Service**: The Groq/Llama 3.3-powered AI assistant component
- **Email_Connector**: The component responsible for IMAP/SMTP and OAuth email integration
- **Billing_Service**: The Stripe-powered subscription and payment component
- **Onboarding_Flow**: The guided setup sequence presented to new Users after registration
- **Feature_Gate**: The enforcement layer that restricts features based on the active Plan

---

## Requirements

### Requirement 1: User Registration and Authentication

**User Story:** As a visitor, I want to create an account and securely log in, so that I can access my personalized AO Mail workspace.

#### Acceptance Criteria

1. WHEN a visitor submits a valid registration form with name, email, and password, THE System SHALL create a new User account and send an email verification message to the provided address.
2. WHEN a visitor submits a registration form with an email address already associated with an existing account, THE System SHALL reject the submission and display a descriptive error message.
3. WHEN a User clicks the verification link in the email verification message, THE System SHALL mark the User's email as verified and redirect the User to the Onboarding_Flow.
4. IF a User attempts to access any authenticated route before verifying their email, THEN THE System SHALL redirect the User to an email verification notice page.
5. WHEN a registered User submits valid credentials on the login form, THE System SHALL authenticate the User and redirect them to the Dashboard.
6. IF a User submits invalid credentials on the login form, THEN THE System SHALL reject the attempt and display a generic invalid credentials error without revealing which field is incorrect.
7. WHEN a User requests a password reset by submitting their email address, THE System SHALL send a password reset link to that address if the address matches a registered account.
8. WHEN a User submits a new password using a valid password reset token, THE System SHALL update the User's password, invalidate the token, and redirect the User to the login page.
9. IF a User submits a new password using an expired or invalid password reset token, THEN THE System SHALL display a descriptive error and prompt the User to request a new reset link.
10. WHEN a User logs out, THE System SHALL invalidate the session and redirect the User to the login page.
11. WHERE Google OAuth is enabled, THE System SHALL allow Users to register and log in using their Google account without requiring a separate password.
12. WHERE Microsoft OAuth is enabled, THE System SHALL allow Users to register and log in using their Microsoft account without requiring a separate password.

---

### Requirement 2: Subscription Plans and Feature Gating

**User Story:** As a product owner, I want clearly defined subscription tiers with enforced feature limits, so that the platform generates revenue while offering genuine value at each tier.

#### Acceptance Criteria

1. THE System SHALL offer three Plans: Free, Pro, and Business, each with distinct feature entitlements.
2. THE System SHALL enforce the following limits for the Free Plan:
   - 1 connected email account
   - 50 AI assistant queries per month
   - Access to inbox, sent, drafts, archive, trash, and starred folders
   - No bulk messaging
   - No team/organization features
3. THE System SHALL enforce the following limits for the Pro Plan:
   - Up to 3 connected email accounts
   - 500 AI assistant queries per month
   - Full access to all individual features including bulk messaging, labels, rules, and analytics
   - No team/organization features
4. THE System SHALL enforce the following limits for the Business Plan:
   - Up to 10 connected email accounts per Seat
   - 2,000 AI assistant queries per month per Seat
   - All Pro features plus team management, shared labels, and admin controls
   - Configurable number of Seats (minimum 2)
5. WHEN a User attempts to use a feature not included in their active Plan, THE Feature_Gate SHALL block the action and display an upgrade prompt with a link to the pricing page.
6. WHEN a User's AI query count reaches the monthly limit for their Plan, THE Feature_Gate SHALL block further AI queries and display a usage limit message with an upgrade prompt.
7. THE System SHALL reset each User's monthly AI query count on the first day of each calendar month.
8. WHEN a User's Plan is downgraded, THE Feature_Gate SHALL immediately apply the lower tier's limits to the User's account.
9. WHEN a User's Plan is upgraded, THE Feature_Gate SHALL immediately apply the higher tier's entitlements to the User's account.

---

### Requirement 3: Payment Integration and Billing Management

**User Story:** As a User, I want to subscribe to a paid plan and manage my billing details, so that I can access premium features with a transparent and secure payment experience.

#### Acceptance Criteria

1. WHEN a User selects a paid Plan and submits valid payment details, THE Billing_Service SHALL create a Stripe subscription and activate the selected Plan on the User's account.
2. WHEN a Stripe subscription renewal payment succeeds, THE Billing_Service SHALL extend the User's Plan expiry by one billing period.
3. IF a Stripe subscription renewal payment fails, THEN THE Billing_Service SHALL notify the User by email and begin a grace period of 7 days before downgrading the account to the Free Plan.
4. WHEN a User cancels their subscription, THE Billing_Service SHALL schedule the cancellation at the end of the current billing period and maintain full Plan access until that date.
5. WHEN a User updates their payment method, THE Billing_Service SHALL replace the stored payment method in Stripe without storing raw card data in the System's database.
6. THE Billing_Service SHALL provide each User with access to a billing portal where they can view invoices, update payment methods, and manage their subscription.
7. WHEN a Stripe webhook event is received, THE Billing_Service SHALL validate the webhook signature before processing the event.
8. THE System SHALL support both monthly and annual billing cycles, with annual billing offered at a discounted rate.
9. WHEN an Organization upgrades or downgrades the number of Seats on a Business Plan, THE Billing_Service SHALL apply prorated charges or credits to the next invoice.

---

### Requirement 4: Real Email Integration

**User Story:** As a User, I want to connect my real email accounts, so that I can manage my actual emails through AO Mail instead of mock data.

#### Acceptance Criteria

1. WHEN a User connects an email account via Google OAuth, THE Email_Connector SHALL obtain and securely store OAuth tokens and begin syncing the User's Gmail inbox.
2. WHEN a User connects an email account via Microsoft OAuth, THE Email_Connector SHALL obtain and securely store OAuth tokens and begin syncing the User's Outlook inbox.
3. WHEN a User connects an email account via IMAP/SMTP, THE Email_Connector SHALL validate the provided credentials by establishing a test connection before saving them.
4. IF IMAP/SMTP credentials fail validation, THEN THE Email_Connector SHALL display a descriptive connection error and not save the credentials.
5. WHEN a connected email account receives a new message, THE Email_Connector SHALL sync the message to the System within 5 minutes.
6. WHEN a User sends an email through AO Mail, THE Email_Connector SHALL transmit the message via the connected account's SMTP server and save a copy to the sent folder.
7. WHEN a User archives, deletes, or moves an email in AO Mail, THE Email_Connector SHALL reflect the same action on the remote email server.
8. THE Email_Connector SHALL encrypt all stored OAuth tokens and IMAP/SMTP credentials at rest using AES-256 encryption.
9. WHEN a User disconnects an email account, THE Email_Connector SHALL revoke stored tokens and delete all locally cached messages for that account.
10. WHILE a User is within the Free Plan, THE Feature_Gate SHALL limit the User to 1 connected email account.

---

### Requirement 5: Multi-User Business Accounts

**User Story:** As a business administrator, I want to manage a team of users under a single subscription, so that my organization can collaborate efficiently within AO Mail.

#### Acceptance Criteria

1. WHEN an Admin creates an Organization, THE System SHALL associate the Organization with the Admin's Business Plan subscription.
2. WHEN an Admin invites a new Member by email address, THE System SHALL send an invitation email containing a unique join link valid for 48 hours.
3. IF an invited Member's join link has expired, THEN THE System SHALL display an expiry message and prompt the Admin to resend the invitation.
4. WHEN an invited User accepts the invitation and completes registration, THE System SHALL add the User to the Organization and consume one Seat from the subscription.
5. IF an Admin attempts to invite a new Member when all Seats are occupied, THEN THE System SHALL block the invitation and prompt the Admin to purchase additional Seats.
6. WHEN an Admin removes a Member from the Organization, THE System SHALL revoke the Member's access to Organization resources and release the Seat.
7. WHEN an Admin assigns the Admin role to a Member, THE System SHALL grant that Member administrative privileges within the Organization.
8. WHEN an Admin revokes the Admin role from a Member, THE System SHALL remove that Member's administrative privileges.
9. THE System SHALL prevent an Organization from having zero Admins at any time; the last Admin cannot be demoted or removed without first assigning another Admin.
10. WHILE a User is a Member of an Organization, THE System SHALL display Organization-level shared labels and allow the Member to view shared email threads as permitted by the Admin.

---

### Requirement 6: AI Usage Limits per Plan

**User Story:** As a product owner, I want AI feature usage to be metered and enforced per plan tier, so that AI costs are controlled and users are incentivized to upgrade.

#### Acceptance Criteria

1. THE System SHALL track each User's AI query count within the current calendar month.
2. WHEN a User submits a query to the AI_Service, THE System SHALL increment the User's monthly AI query count by 1 before processing the query.
3. IF a User's monthly AI query count equals or exceeds the Plan limit before a query is submitted, THEN THE Feature_Gate SHALL reject the query, return an informative error message, and not increment the count.
4. THE System SHALL display the User's current AI usage (queries used / monthly limit) in the Settings page and the AI panel.
5. WHEN a User's AI query count reaches 80% of their Plan limit, THE System SHALL display a usage warning notification in the UI.
6. FOR the Business Plan, THE System SHALL track AI query usage per Seat independently and apply the per-Seat limit to each Member.
7. WHEN a User upgrades their Plan mid-month, THE System SHALL retain the existing query count and apply the new Plan's higher limit immediately.

---

### Requirement 7: Onboarding Flow

**User Story:** As a new User, I want a guided setup experience after registration, so that I can connect my email and configure AO Mail quickly without confusion.

#### Acceptance Criteria

1. WHEN a new User completes email verification, THE System SHALL redirect the User to the Onboarding_Flow before showing the Dashboard.
2. THE Onboarding_Flow SHALL present steps in the following order: (1) Welcome & plan selection, (2) Connect email account, (3) AI preferences, (4) Complete.
3. WHEN a User completes all Onboarding_Flow steps, THE System SHALL mark the onboarding as complete and redirect the User to the Dashboard.
4. WHEN a User skips a non-mandatory Onboarding_Flow step, THE System SHALL allow the User to proceed to the next step without completing the skipped step.
5. IF a User navigates away from the Onboarding_Flow before completing it, THE System SHALL resume the Onboarding_Flow from the last incomplete step on the User's next login.
6. THE Onboarding_Flow SHALL display the pricing plans and allow the User to select and subscribe to a paid Plan during step 1.
7. WHEN a User completes the Onboarding_Flow without selecting a paid Plan, THE System SHALL activate the Free Plan on the User's account.

---

### Requirement 8: Landing and Marketing Page

**User Story:** As a visitor, I want to view a professional marketing page with clear pricing information, so that I can understand AO Mail's value and decide whether to sign up.

#### Acceptance Criteria

1. THE System SHALL serve a public landing page at the root URL ("/") that is accessible without authentication.
2. THE Landing page SHALL include the following sections: Hero, Features overview, Pricing plans, Testimonials/social proof, and a Call-to-action footer.
3. THE Pricing section SHALL display all three Plans side by side with their monthly and annual prices, feature lists, and a sign-up or upgrade call-to-action button for each Plan.
4. WHEN a visitor clicks a sign-up call-to-action on the Landing page, THE System SHALL redirect the visitor to the registration page with the selected Plan pre-selected.
5. WHEN an authenticated User visits the Landing page, THE System SHALL display the User's current Plan and provide a link to the billing portal instead of the sign-up call-to-action.
6. THE Landing page SHALL achieve a Lighthouse performance score of 80 or above on desktop.
7. THE Landing page SHALL be fully responsive and render correctly on viewport widths from 320px to 2560px.
