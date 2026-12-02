# On-site enquiries

The programmes page now has a bilingual form at `/programmes#enquiries`, also linked from every page's footer. Topics include programmes, universities, scholarships, life abroad, consultations, partnerships and general enquiries.

`POST /api/enquiries` validates the request on the server, sends plain-text email to the fixed recipient **arjaaom@gmail.com**, and sets Reply-To to the visitor's email. It never accepts a recipient supplied by the visitor. Personal information is not logged or stored in a database. The provider processes the message for delivery.

## Activation still needed

No email credentials or ARJAA Supabase project were present when this was implemented. The endpoint returns 503 while unconfigured and the form explicitly says the message has not been sent. There is no mock-success production path.

1. Verify an ARJAA-owned sending domain in Resend.
2. Configure server-only `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` (for example, `ARJAA <enquiries@arjaaom.com>`, only after domain verification).
3. For local Cloudflare/Vinext development, put these in an ignored `.dev.vars` file. For Next development use `.env.local`. For deployment add them as Worker/server secrets and restart the preview after setting local configuration. Never commit real keys.
4. Test one real enquiry and confirm receipt in the ARJAA inbox before launch. API acceptance is not proof of inbox delivery; inspect provider delivery/bounce events if needed.

Resend API reference: https://resend.com/docs/api-reference/emails/send-email

## Protections and validation

Required name, email and message; allowlisted topics; bounded field lengths and a 24KB actual request-body limit; same-origin check; hidden honeypot; 15-second provider timeout; disabled submit while sending; request/content idempotency key for safe unchanged retries. Typed fields remain intact after an error. The in-memory five-attempt/10-minute limit per email is instance-local. Configure a persistent edge/IP rate limit on `/api/enquiries` before public launch; this local guard alone is not distributed spam protection.

Run `node scripts/test-enquiries.mjs` for mocked transport tests (no emails sent), plus TypeScript and targeted ESLint checks. A consultation enquiry is a message, not a confirmed appointment.

## Contextual enquiries (15 October 2026)

Scholar/ambassador introductions, nominations, saved-profile company enquiries, About team introductions, programme questions, university profiles, podcast guest requests and consultation reviews use the same direct-submit form. Each contextual form displays the request type and selected person/programme/institution, including their role/country where applicable. The subject and message carry this context to **arjaaom@gmail.com**. Replies address the visitor via Reply-To. ARJAA coordinates introductions; requests are not sent to scholars personally.

The user signed into Resend, then clarified they do not currently own a domain and will purchase one later. Before this clarification a pending, unverified `mail.arjaaom.com` entry was created in Resend. No DNS records were changed, no key was created and no email was sent. Do not verify that entry unless the user later confirms ownership. Use the actual purchased domain for production. The account's test-recipient address differs from the requested Gmail inbox, so the test sender cannot activate the requested routing today.
