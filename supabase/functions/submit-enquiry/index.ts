import { z } from 'npm:zod@3.24.2';
import { isValidPhoneNumber } from 'npm:libphonenumber-js@1.12.9';

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 300;
const IDEMPOTENCY_TTL_SECONDS = 300;

const ALLOWED_ORIGINS = new Set<string>([
  'https://vyntriodesgin.vercel.app',
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
]);

const PROJECT_TYPES = [
  'Website Design & Build',
  'E-Commerce Storefront',
  'Web Application / SaaS',
  '3D & Motion Experience',
  'Optimization & Retainer',
] as const;

const BUDGET_RANGES = [
  '$5k – $15k',
  '$15k – $35k',
  '$35k – $75k',
  '$75k+',
] as const;

const enquiryPayloadSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().min(1).max(254).email(),
    phone: z
      .string()
      .trim()
      .min(1)
      .refine((val) => isValidPhoneNumber(val), {
        message: 'Invalid phone number',
      }),
    company: z.string().trim().max(120).optional().default(''),
    projectType: z.enum(PROJECT_TYPES),
    budget: z.enum(BUDGET_RANGES),
    description: z.string().trim().min(30).max(2000),
    website: z.string().max(0).optional().default(''),
    turnstileToken: z.string().trim().min(1),
    idempotencyKey: z.string().trim().min(8).max(128).optional(),
  })
  .strict();

type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>;

function getCorsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Vary': 'Origin',
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  corsHeaders: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function readBodyWithLimit(req: Request, maxBytes: number): Promise<string | null> {
  if (!req.body) return '';
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

async function verifyTurnstile(token: string, clientIp: string): Promise<boolean> {
  const secret = Deno.env.get('TURNSTILE_SECRET_KEY');
  if (!secret) return false;

  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);
  if (clientIp && clientIp !== 'unknown') {
    formData.append('remoteip', clientIp);
  }

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

async function checkRateLimit(clientIp: string): Promise<boolean> {
  const url = Deno.env.get('RATE_LIMIT_API_URL');
  const apiKey = Deno.env.get('RATE_LIMIT_API_KEY');
  if (!url || !apiKey) return true;

  const key = `vyntrio:ratelimit:${clientIp}`;
  const res = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, RATE_LIMIT_WINDOW_SECONDS, 'NX'],
    ]),
  });

  if (!res.ok) return true;
  const results = (await res.json()) as Array<{ result?: number }>;
  const count = results?.[0]?.result ?? 1;
  return count <= RATE_LIMIT_MAX_REQUESTS;
}

async function checkIdempotency(idempotencyKey?: string): Promise<boolean> {
  if (!idempotencyKey) return true;
  const url = Deno.env.get('RATE_LIMIT_API_URL');
  const apiKey = Deno.env.get('RATE_LIMIT_API_KEY');
  if (!url || !apiKey) return true;

  const key = `vyntrio:idempotency:${idempotencyKey}`;
  const res = await fetch(`${url}/set/${encodeURIComponent(key)}/1?EX=${IDEMPOTENCY_TTL_SECONDS}&NX`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });

  if (!res.ok) return true;
  const data = (await res.json()) as { result?: string | null };
  return data.result === 'OK';
}

function buildAdminEmailHtml(payload: EnquiryPayload, referenceId: string, submittedAt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background:#000000;color:#FFFFFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#000000;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#09090D;border:1px solid #27272A;border-radius:16px;padding:32px;">
          <tr>
            <td>
              <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#818CF8;">VYNTRIO DESIGN — STUDIO DESK</p>
              <h1 style="margin:12px 0 8px;font-size:24px;font-weight:600;color:#FFFFFF;">New Project Enquiry</h1>
              <p style="margin:0 0 24px;font-size:13px;color:#8E8E93;">Reference ID: <strong style="color:#818CF8;">${escapeHtml(referenceId)}</strong> &bull; ${escapeHtml(submittedAt)}</p>
              <table width="100%" cellpadding="8" cellspacing="0" style="border-top:1px solid #27272A;font-size:14px;">
                <tr><td style="color:#8E8E93;width:140px;">Client Name</td><td style="color:#FFFFFF;">${escapeHtml(payload.name)}</td></tr>
                <tr><td style="color:#8E8E93;">Email</td><td style="color:#FFFFFF;">${escapeHtml(payload.email)}</td></tr>
                <tr><td style="color:#8E8E93;">Phone</td><td style="color:#FFFFFF;">${escapeHtml(payload.phone)}</td></tr>
                <tr><td style="color:#8E8E93;">Company</td><td style="color:#FFFFFF;">${escapeHtml(payload.company || 'Not provided')}</td></tr>
                <tr><td style="color:#8E8E93;">Service</td><td style="color:#FFFFFF;">${escapeHtml(payload.projectType)}</td></tr>
                <tr><td style="color:#8E8E93;">Budget</td><td style="color:#FFFFFF;">${escapeHtml(payload.budget)}</td></tr>
              </table>
              <div style="margin-top:20px;padding:16px;background:#000000;border:1px solid #27272A;border-radius:12px;">
                <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:#8E8E93;">Project Description</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#FFFFFF;white-space:pre-wrap;">${escapeHtml(payload.description)}</p>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientEmailHtml(payload: EnquiryPayload, referenceId: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background:#000000;color:#FFFFFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#000000;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#09090D;border:1px solid #27272A;border-radius:16px;padding:32px;">
          <tr>
            <td>
              <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#818CF8;">VYNTRIO DESIGN</p>
              <h1 style="margin:12px 0 12px;font-size:24px;font-weight:600;color:#FFFFFF;">We've Received Your Enquiry</h1>
              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#D4D4D8;">
                Hi ${escapeHtml(payload.name)}, thank you for reaching out to VYNTRIO DESIGN. Your project brief for <strong style="color:#FFFFFF;">${escapeHtml(payload.projectType)}</strong> has been received.
              </p>
              <div style="margin:20px 0;padding:14px 16px;background:#000000;border:1px solid #27272A;border-radius:12px;">
                <span style="font-size:12px;color:#8E8E93;">Reference ID: </span>
                <strong style="font-size:13px;color:#818CF8;font-family:monospace;">${escapeHtml(referenceId)}</strong>
              </div>
              <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#D4D4D8;">
                Our studio team is reviewing your requirements and will respond within one business day.
              </p>
              <a href="https://vyntriodesgin.vercel.app/" style="display:inline-block;padding:12px 24px;background:#FFFFFF;color:#000000;text-decoration:none;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;">Visit Vyntrio Design</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
    }),
  });
  return res.ok;
}

Deno.serve(async (req: Request): Promise<Response> => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse(403, { ok: false, error: 'Origin not allowed.' }, corsHeaders);
    }
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' }, corsHeaders);
  }

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse(403, { ok: false, error: 'Origin not allowed.' }, corsHeaders);
  }

  const rawBody = await readBodyWithLimit(req, MAX_BODY_BYTES);
  if (rawBody === null) {
    return jsonResponse(413, { ok: false, error: 'Request payload too large.' }, corsHeaders);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON payload.' }, corsHeaders);
  }

  const validation = enquiryPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    return jsonResponse(
      400,
      { ok: false, error: 'Please check your form fields and try again.' },
      corsHeaders
    );
  }

  const payload = validation.data;
  if (payload.website && payload.website.length > 0) {
    return jsonResponse(400, { ok: false, error: 'Invalid submission.' }, corsHeaders);
  }

  const clientIp =
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';

  const allowedByRateLimit = await checkRateLimit(clientIp);
  if (!allowedByRateLimit) {
    return jsonResponse(
      429,
      { ok: false, error: 'Too many requests. Please try again in a few minutes.' },
      corsHeaders
    );
  }

  const isUniqueSubmission = await checkIdempotency(payload.idempotencyKey);
  if (!isUniqueSubmission) {
    return jsonResponse(
      409,
      { ok: false, error: 'Duplicate submission detected. Please wait before retrying.' },
      corsHeaders
    );
  }

  const turnstileValid = await verifyTurnstile(payload.turnstileToken, clientIp);
  if (!turnstileValid) {
    return jsonResponse(
      400,
      { ok: false, error: 'Security verification failed. Please retry.' },
      corsHeaders
    );
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const adminEmail = Deno.env.get('ADMIN_EMAIL');
  const senderEmail = Deno.env.get('SENDER_EMAIL');

  if (!resendApiKey || !adminEmail || !senderEmail) {
    console.error('Missing required email environment secrets.');
    return jsonResponse(
      500,
      { ok: false, error: 'Enquiry service is temporarily unavailable.' },
      corsHeaders
    );
  }

  const referenceId = `VYN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const adminSent = await sendResendEmail({
    apiKey: resendApiKey,
    from: senderEmail,
    to: adminEmail,
    subject: 'New Project Enquiry — VYNTRIO DESIGN',
    html: buildAdminEmailHtml(payload, referenceId, submittedAt),
    replyTo: payload.email,
  });

  if (!adminSent) {
    console.error('Failed to deliver admin notification email.');
    return jsonResponse(
      502,
      { ok: false, error: 'Unable to deliver your enquiry right now. Please try again.' },
      corsHeaders
    );
  }

  const clientSent = await sendResendEmail({
    apiKey: resendApiKey,
    from: senderEmail,
    to: payload.email,
    subject: "We've Received Your Enquiry — VYNTRIO DESIGN",
    html: buildClientEmailHtml(payload, referenceId),
  });

  return jsonResponse(
    200,
    {
      ok: true,
      referenceId,
      partialDelivery: !clientSent,
      message: `Thank you, ${payload.name}. Your project brief has been received by our studio desk.`,
    },
    corsHeaders
  );
});
