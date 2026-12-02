# arjaa.om connection — 16 October 2026

## Website

Production: https://www.arjaa.om/ (https://arjaa.om/ redirects here).
Vercel project `arjaa`, team `emadalkhusaibi17-7526`.
Deployment `dpl_DXJMhgTHxXYXEPDhafGqtRf6BDtW` is READY.
Both domains are ownership verified, DNS configured correctly, and HTTPS valid.
The user saved ns1.vercel-dns.com and ns2.vercel-dns.com at Ooredoo.
Vercel DNS zone is enabled and provides automatic apex/wildcard ALIAS records.

## Website enquiries

Resend sending domain `mail.arjaa.om` is verified in Ireland (eu-west-1).
Domain ID: `545c2eab-9590-4216-83d6-1fda89e990ab`.
Receiving is disabled; this is the website sending domain, not a hosted inbox.
The old unused `mail.arjaaom.com` domain remains untouched.

DNS records added to Vercel:

- resend._domainkey.mail TXT: Resend DKIM public key, record rec_cc102fcc4541776547e5aa18
- rsend.mail CNAME rsend-euw1.forge.rmta.net, record rec_db795b7f3104b35146165581
- send.mail CNAME send.forge.rmta.net, record rec_349296511c8569c29d999099
- _dmarc.mail TXT v=DMARC1; p=none;, record rec_49a10b23062e15031ef91124

Production Config ENQUIRY_FROM_EMAIL: `ARJAA <enquiries@mail.arjaa.om>`.
Production Secret RESEND_API_KEY is configured. User explicitly approved key creation.
Key name: ARJAA website enquiries — production. Sending-only, scoped to mail.arjaa.om.
No secret is stored in source, notes or chat. Temporary transfer file was removed.
The server fixes the recipient to arjaaom@gmail.com, uses the submitter as Reply-To,
and includes enquiry topic and selected person/programme context.

Mock enquiry checks passed for validation, origin, size limits, fixed recipient,
reply-to, idempotency, provider failures, Arabic and named enquiry context.

One labelled production test was submitted through /programmes#enquiries.
The website displayed successful provider acceptance. Resend POST /emails returned 200.
Email ID: `01a144d2-34d4-724e-9a62-736275a833e8`.
Log ID: `c97b6a04-433a-4a71-8161-8b4245362029`.
Subject: ARJAA · general. To: arjaaom@gmail.com.
The user explicitly confirmed receipt in Gmail: "Yes, it arrived". End-to-end
delivery is confirmed by the recipient. The Resend dashboard still showed queued
at the last check, so its delivery event was not independently confirmed.
Do not send another copy of this test unnecessarily.

## Separate mailbox

The user requested a separate send/receive inbox at info@arjaa.om and asked to
check Zoho's free plan. The current UK signup offered no free plan; Mail Lite was
listed at GBP 0.80/user/month billed annually, plus local taxes.
The user chose to leave the separate inbox for now. No Zoho account, subscription,
mailbox or apex MX records were created. Keep website enquiries going to Gmail.


## Recipient investigation

User reported enquiries arriving at their personal address and clarified that
ARJAA Gmail must remain the destination. No recipient change was needed.
Inspected live Resend record 01a144d5-a2c0-7128-90c3-97db0632c4fb:
To: arjaaom@gmail.com; Reply-To: submitter's personal email.
Subject: ARJAA · ambassador-introduction · Fajer Al Balushi.
Both sent and delivered events are present (16 October 2026).
The original general setup test also now shows delivered.
A scoped Gmail search in the personal account for in:anywhere
from:enquiries@mail.arjaa.om returned no matching messages.
Explained that Reply-To is the enquirer's address, not the destination inbox.
Evidence: docs/enquiry-recipient-verified.png. No code or DNS changes made.
