# Intent: MVP Build Plan

Date: 23 December 2026
Source: `PROJECT_BRIEF.md` (section numbers below refer to it) and the 14 design mockups.
Status: draft. The items in "Decisions needed" are still open.

## 1. What the MVP must prove

> Can Intent understand a user's request, identify genuinely suitable respondents and successfully connect both parties? (§20)

The MVP is finished when this works with real accounts and real data:

1. A person declares an Intent in text.
2. The AI structures it and asks only for what is missing.
3. Eligible businesses are matched and notified.
4. A business sends an offer.
5. Both sides chat.
6. The person selects a respondent and marks the Intent fulfilled.

## 2. Where we are

| Area | Today |
|---|---|
| Consumer screens | Built, using sample data |
| Business screens | Built from the client's second set of 22 mockups, using sample data |
| AI interpretation | Temporary word matcher on the phone (`src/data/interpret.ts`) |
| Login, database, matching, notifications, payments, admin | Not started |

Gaps in the existing screens:

- The user cannot choose Local, National or International reach (§16).
- On the consumer side there are no screens for Intent detail/status, offer comparison, fulfilment and rating, or personal profile (§7.1).

## 2b. Client design feedback (December 2026)

- Colours must be consistent. Use yellow instead of green.
- Applied in `src/theme/index.ts`: yellow and navy only. Red is only for destructive actions. The verified tick stays blue.
- The new mockups show the customer's phone number and call buttons. The app leaves these out because the brief (§10, §15) keeps contact details hidden until they are shared. Confirmed by the client on WhatsApp: numbers are never shared (see 2c).

## 2c. Client changes: profile, navigation and calls

- Bottom navigation: Home, Intent, Chat, Profile. This replaces the brief's advice against bottom navigation (§7.1, §20). Used for both account types.
- Profile, Settings and Manage Account are now separate screens, following the client's mockup in yellow and navy.
- People chat and call inside the app. Phone numbers are never shared, so the "Share My Contact" action was removed.
- The call screen is a preview. Real calls need a voice service, a server to issue call tokens, microphone permission and a new app build.
- Not available yet: dark theme, other currencies, languages and regions, help and legal pages.

## 3. Technology

| Part | Choice | Status |
|---|---|---|
| Mobile app | React Native, Expo, TypeScript | In use |
| Database, login, chat, file storage | Supabase | Proposed |
| AI interpretation | Claude, called from the server only | Proposed |
| Meaning-based matching | pgvector in Supabase, plus an embedding model | Model to be chosen |
| In-app voice calls | Provider to be chosen | Needed |
| Push notifications | Expo Notifications | Proposed |
| Subscriptions | Paystack | Proposed |
| Admin console | Next.js website | Proposed |

API keys stay on the server and never go inside the app.

## 4. Main data

| Table | Holds |
|---|---|
| `profiles` | Person, account type, city, country |
| `businesses` | Business identity, verification status, trial and plan status |
| `business_members` | Which people belong to which business |
| `capabilities` | What a respondent offers: categories, areas, price range, availability |
| `intents` | Original text, category, location, reach, budget, currency, timeline, visibility, status |
| `intent_requirements` | Each requirement, marked mandatory or flexible |
| `intent_invites` | Respondents authorised on a private Intent |
| `matches` | Intent, respondent, score, strength, reasons |
| `offers` | Price, description, photos, availability, status |
| `conversations`, `messages` | Chat between requester and respondent |
| `calls` | In-app call records: who called, when, how long |
| `fulfilments`, `reviews` | Selected offer, outcome, rating |
| `verifications` | Identity and business checks, kept as separate types |
| `subscriptions` | Plan, trial end date, payment status |
| `notifications`, `reports` | Alerts, complaints and disputes |

Store country and currency on every relevant record, so the system is not hardcoded to Nigeria (§16).

**Intent status:** draft → matching → active → selected → fulfilled or closed.

**Offer status:** sent → selected, declined or withdrawn.

## 5. Rules the system must enforce

These belong in the database and server, not only on the screens.

1. A respondent sees an Intent only if they were matched or invited. There is no public list of Intents.
2. Private Intents are visible only to the requester and authorised respondents.
3. Phone numbers are never shared between users. They chat and call inside the app.
4. Failing a mandatory requirement means no match, however similar everything else is.
5. Matching never goes beyond the reach the user chose.
6. After the 7-day trial, a business needs a plan to keep using paid features.
7. The AI never commits money, shares private details or selects an offer for the user.

## 6. How matching works

1. **Filter:** category, reach, visibility, business status and mandatory requirements.
2. **Score:** meaning, budget, location, availability, verification and reputation.
3. **Label:** exact, strong or partial. Partial is used only where the user is flexible.
4. **Notify** the eligible respondents and save the reasons for each match.
5. **No match:** tell the user honestly and keep the Intent open for new respondents.

Example from the brief (§9), used as a test: for a 4-bedroom duplex in Lekki Phase 1 at a maximum of ₦250M, a qualifying ₦250M property is a strong match, a ₦270M one is partial only if the budget is flexible, and a 3-bedroom is not eligible.

## 7. Build order

### Step 0: Make the work safe
- Commit the current code and docs, and add a private remote backup.
- Get the app running on a real phone and approve the look.
- **Done when:** the app opens on a phone and the code is backed up.

### Step 1: Accounts and database
- Supabase project, tables and access rules.
- Real personal and business sign-up, sign-in, password reset and sign-out.
- **Done when:** both account types can register, and one user cannot read another user's private data.

### Step 2: Declare an Intent
- Claude on the server replaces the temporary word matcher.
- Clarifying questions, reach selection, review and save.
- My Intents and Intent detail use real data.
- **Done when:** a set of realistic test requests is structured correctly, and clear requests are not asked unnecessary questions.

### Step 3: Business profile and capabilities
- Business profile, capabilities, service areas and price ranges.
- Verification submission, with manual approval at first.
- Intent input on the business home.
- **Done when:** a business can describe what it offers and be approved.

### Step 4: Matching and notifications
- Matching as described in section 6.
- Incoming matched Intents screen, in-app alerts and push notifications.
- **Done when:** the example in section 6 gives the right result and only eligible businesses are notified.

### Step 5: Offers, chat and fulfilment
- Send offer, compare offers, real-time chat and in-app voice calls.
- Select a respondent, mark as fulfilled, and rate.
- Report a user or problem.
- **Done when:** two real phones can complete the journey in section 1.

### Step 6: Subscription
- 7-day trial, plans, payment, and access changes when a plan ends.
- **Done when:** a test payment activates a plan and an expired trial loses paid access.

### Step 7: Admin console
- Users, verification approvals, Intents, matches, reports and subscriptions.
- Before this exists, approvals are done directly in Supabase.
- **Done when:** staff can run daily operations without touching the database.

### Step 8: Pilot launch
- Recruit respondents **before** inviting consumers, because an empty network disappoints both sides (§23).
- Security and privacy review, store listings, privacy policy and terms.
- **Done when:** a small real group is using it and we are measuring results.

## 8. Not in the MVP

- **Excluded at the start by the brief (§20):** public marketplace, Explore page, social network, public feeds, complex bottom navigation, large advertising system.
- **Later:** voice and image input, financial-readiness checks, pay-per-qualified-Intent, team assignment and advanced analytics, public APIs, multiple languages.

## 9. What we measure

Fulfilment rate comes first (§22). After that: requests understood correctly, Intents with at least one suitable match, time to first response, offers per Intent, selection rate, and trial-to-paid conversion.

## 10. Decisions needed

| # | Question | Recommendation |
|---|---|---|
| 1 | Which categories launch first? The brief lists five. | Real estate and automobile |
| 2 | Is subscription in the MVP? §20 includes it, but §21 puts it in Phase 3. | Include the trial and one simple paid plan |
| 3 | What are the plan prices? The brief leaves them to market testing. | Mockups show Starter ₦9,999, Premium ₦49,999, Enterprise ₦99,999 per month. Client to confirm |
| 4 | Do personal users pay? One mockup shows "Intent Pro", but the brief charges businesses. | Free for personal users |
| 5 | How do freelancers and individual sellers respond? | Use a business account marked "Individual" |
| 6 | Which documents prove a business is genuine? | Client to confirm the list |
| 7 | Who designs the missing business screens? | Done: client sent mockups in December 2026 |
| 8 | Who owns and pays for the Supabase, Claude, Paystack, Expo and app store accounts? | The client's company |

## 11. Main risks

| Risk | What we do |
|---|---|
| Not enough businesses at launch | Few categories, one city, recruit supply first |
| Poor matches | Strict mandatory rules, saved match reasons, test requests |
| App store payment rules may limit Paystack inside the app | Check Apple and Google rules before Step 6; web payment is a possible route |
| Personal data and Nigeria's NDPA | Collect little, record consent, get legal review before launch |
| Fake businesses | Manual approval and reporting from the start |
