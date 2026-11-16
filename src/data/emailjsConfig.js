// ─────────────────────────────────────────────────────────────────────────────
//  EmailJS Configuration
//  Sign up FREE at https://www.emailjs.com (200 emails/month on free plan)
//
//  Steps to get your real keys:
//  1. Go to https://www.emailjs.com and create an account
//  2. Add an Email Service (Gmail, Outlook, etc.) → copy the SERVICE_ID
//  3. Create an Email Template              → copy the TEMPLATE_ID
//  4. Go to Account → API Keys             → copy the PUBLIC_KEY
//  5. Replace the placeholder values below with your real keys
// ─────────────────────────────────────────────────────────────────────────────

export const EMAILJS_CONFIG = {
  SERVICE_ID:  'YOUR_SERVICE_ID',    // e.g. 'service_abc123'
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',   // e.g. 'template_xyz789'
  PUBLIC_KEY:  'YOUR_PUBLIC_KEY',    // e.g. 'user_AbCdEfGhIj'
};

// ─────────────────────────────────────────────────────────────────────────────
//  Suggested EmailJS Template variables (use these exact names in your template)
//
//  {{from_name}}       — sender's full name
//  {{from_email}}      — sender's email address
//  {{phone}}           — sender's phone number
//  {{organization}}    — sender's organisation
//  {{service}}         — service they're interested in
//  {{plan}}            — preferred plan (Basic / Standard / Premium)
//  {{message}}         — their message
//  {{to_email}}        — your receiving email (set in template or here)
//  {{reply_to}}        — same as from_email (for easy reply)
// ─────────────────────────────────────────────────────────────────────────────

export const RECIPIENT_EMAIL = 'your@email.com'; // Replace with your real email
