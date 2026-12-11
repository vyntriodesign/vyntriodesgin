# VYNTRIO DESIGN — Enquiry Form Setup & Deployment Guide

## 1. Architecture Overview

- **Frontend**: React 19 + TypeScript + Zod + `libphonenumber-js` + Cloudflare Turnstile
- **Backend**: Supabase Edge Function (`supabase/functions/submit-enquiry/index.ts`)
- **Email**: Resend REST API (admin notification + client confirmation, no database storage)
- **Rate Limiting & Idempotency**: Upstash Redis REST API (`RATE_LIMIT_API_URL`, `RATE_LIMIT_API_KEY`)

### Submission Flow
1. User fills out `EnquiryForm` (`src/components/enquiry/EnquiryForm.tsx`).
2. Frontend validates all fields with `enquiryFormSchema` (Zod + `libphonenumber-js`) and requires a Cloudflare Turnstile token.
3. Frontend invokes `supabase.functions.invoke('submit-enquiry', ...)` with the publishable key.
4. Edge Function enforces CORS, HTTP method (`POST`), 16 KB body size limit, strict Zod validation, honeypot check, IP rate limiting, short-lived idempotency, and server-side Turnstile verification.
5. Edge Function sends:
   - **Admin Notification** (`New Project Enquiry — VYNTRIO DESIGN`) with `Reply-To` set to the client's email.
   - **Client Confirmation** (`We've Received Your Enquiry — VYNTRIO DESIGN`) with the generated `VYN-XXXXXXXX` reference ID.

---

## 2. Environment Variables

### Frontend (`.env` / Vercel)
```env
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<supabase-publishable-key>
VITE_TURNSTILE_SITE_KEY=<cloudflare-turnstile-site-key>
```

### Backend (Supabase Edge Function Secrets)
Never expose these in Vite or frontend code:
```bash
supabase secrets set \
  RESEND_API_KEY="re_..." \
  ADMIN_EMAIL="studio@vyntriodesign.com" \
  SENDER_EMAIL="Vyntrio Design <noreply@yourdomain.com>" \
  TURNSTILE_SECRET_KEY="0x..." \
  RATE_LIMIT_API_URL="https://<your-upstash-url>.upstash.io" \
  RATE_LIMIT_API_KEY="<your-upstash-rest-token>"
```

---

## 3. External Service Configuration

### Supabase
1. Link your project: `supabase link --project-ref <project-ref>`
2. Deploy the Edge Function:
   ```bash
   supabase functions deploy submit-enquiry --no-verify-jwt
   ```
   *(Uses intentional public gateway access with Turnstile, strict CORS, rate limiting, and Zod validation.)*

### Resend
1. Add and verify your sending domain in Resend (SPF, DKIM, DMARC DNS records).
2. Set `SENDER_EMAIL` to an address on that verified domain.

### Cloudflare Turnstile
1. Create a Turnstile widget in Cloudflare Dashboard.
2. Add hostnames: `vyntriodesgin.vercel.app` and `localhost` (for local dev).
3. Copy the **Site Key** to `VITE_TURNSTILE_SITE_KEY` and **Secret Key** to `TURNSTILE_SECRET_KEY`.

### Upstash Redis (Rate Limiting & Idempotency)
1. Create a free Redis database on Upstash.
2. Copy the REST URL to `RATE_LIMIT_API_URL` and REST Token to `RATE_LIMIT_API_KEY`.

---

## 4. Local Development & Testing

```bash
npm install
npm run dev
```

To test the Edge Function locally:
```bash
supabase functions serve submit-enquiry --env-file supabase/.env.local
```

---

## 5. Verification Checklist

- `npm run lint` — TypeScript check
- `npm run build` — Production Vite build
- Test valid submission, international phone, invalid fields, missing/invalid Turnstile token, and rate limiting.
