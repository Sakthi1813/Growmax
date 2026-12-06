import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import { services } from '../../data/services';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG, RECIPIENT_EMAIL } from '../../data/emailjsConfig';
import siteConfig from '../../data/siteConfig';

const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const schema = z.object({
  fullName:     z.string().min(2, 'Name must be at least 2 characters'),
  email:        z.string().email('Please enter a valid email'),
  phone:        z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .refine((val) => val.replace(/\D/g, '').length >= 10, {
      message: 'Please enter a valid phone number (at least 10 digits)',
    }),
  organization: z.string().optional(),
  service:      z.string().min(1, 'Please select a service'),
  scope:        z.string().min(1, 'Please select a simulation duration or project scope'),
  message:      z.string().min(10, 'Message must be at least 10 characters'),
});

const scopeOptions = [
  { value: '50 ns MD Simulation',                label: '50 ns MD Simulation (Apo-Protein Baseline)' },
  { value: '100 ns MD Simulation (Up to 2 days)', label: '100 ns MD Simulation (Delivery: Up to 2 days)' },
  { value: '200 ns MD Simulation (Up to 3 days)', label: '200 ns MD Simulation (Delivery: Up to 3 days)' },
  { value: '300 ns MD Simulation (Up to 5 days)', label: '300 ns MD Simulation (Delivery: Up to 5 days)' },
  { value: '500 ns MD Simulation',                label: '500 ns MD Simulation' },
  { value: 'Docking / Add-on Analysis Only',      label: 'Molecular Docking / Add-on Analysis (MM-GBSA, PCA, FEL)' },
  { value: 'Research Report',                     label: 'Research Report (Summary / Full / Manuscript-Ready)' },
  { value: 'Custom Quote',                        label: 'Custom System (Protein–Ligand / Complex / Membrane Protein)' },
];

// Check if real EmailJS keys are configured
const isEmailJSConfigured =
  Boolean(EMAILJS_CONFIG.SERVICE_ID) &&
  Boolean(EMAILJS_CONFIG.TEMPLATE_ID) &&
  Boolean(EMAILJS_CONFIG.PUBLIC_KEY) &&
  EMAILJS_CONFIG.SERVICE_ID  !== 'YOUR_SERVICE_ID'  &&
  EMAILJS_CONFIG.TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_CONFIG.PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY';

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [whatsappLink, setWhatsappLink] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName:     '',
      email:        '',
      phone:        '',
      organization: '',
      service:      searchParams.get('service') || '',
      scope:        searchParams.get('scope') || '',
      message:      '',
    },
  });

  // Build formatted default WhatsApp message
  const buildWhatsAppMessage = (data) => {
    return [
      '🔬 *NEW STUDY ENQUIRY - GROWMAX*',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      `👤 *Name:* ${data.fullName}`,
      `📧 *Email:* ${data.email}`,
      `📱 *Phone:* ${data.phone || 'Not provided'}`,
      `🏢 *Organization:* ${data.organization || 'Not provided'}`,
      `🧪 *Service:* ${data.service}`,
      `⏱️ *Duration / Scope:* ${data.scope}`,
      '',
      '📝 *Study Parameters & Brief:*',
      data.message,
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '⚡ _Submitted via GrowMax Web Portal_',
    ].join('\n');
  };

  async function submitEnquiry(data) {
    setSubmitError('');

    const targetPhone = siteConfig.whatsapp?.phoneNumber || '916374355102';
    const autoMessage = buildWhatsAppMessage(data);
    const encodedText = encodeURIComponent(autoMessage);
    const targetUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

    setSubmittedData(data);
    setWhatsappLink(targetUrl);

    // 1. Automatically trigger WhatsApp direct redirection
    try {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    } catch (popupErr) {
      console.warn('Popup blocked, available via direct button:', popupErr);
    }

    // 2. Dispatch backup copy via EmailJS if configured
    if (isEmailJSConfigured) {
      try {
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          {
            from_name:    data.fullName,
            from_email:   data.email,
            reply_to:     data.email,
            to_email:     RECIPIENT_EMAIL,
            phone:        data.phone        || 'Not provided',
            organization: data.organization || 'Not provided',
            service:      data.service,
            plan:         data.scope,
            message:      data.message,
          },
          EMAILJS_CONFIG.PUBLIC_KEY,
        );
      } catch (err) {
        console.warn('EmailJS backup dispatch note:', err);
      }
    } else {
      await new Promise((r) => setTimeout(r, 600));
    }

    setIsSuccess(true);
    reset();
  }

  // ── Success screen ──────────────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-[#031733]/40 border border-emerald-500/30 rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-5 shadow-2xl backdrop-blur-xl">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <h3 className="text-2xl font-extrabold text-navy dark:text-white">
            Enquiry Prepared for WhatsApp!
          </h3>
          <p className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            Direct Routing to GrowMax ({siteConfig.whatsapp?.displayNumber || '+91 63743 55102'})
          </p>
        </div>

        <p className="text-muted dark:text-gray-300 text-sm max-w-lg leading-relaxed">
          Your study brief has been formatted into an enquiry. If WhatsApp did not open automatically, click the button below to open your chat directly.
        </p>

        {/* Primary WhatsApp Direct Button */}
        {whatsappLink && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:scale-105 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Open in WhatsApp &amp; Send Message</span>
          </a>
        )}

        {/* Formatted Message Preview Card */}
        {submittedData && (
          <div className="w-full mt-2 bg-white/70 dark:bg-[#070E1C]/80 border border-emerald-500/20 rounded-2xl p-4 text-left text-xs font-mono space-y-1 text-gray-700 dark:text-gray-300">
            <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center justify-between">
              <span>Default Pre-filled Message</span>
              <span className="text-gray-400 font-normal">To: {siteConfig.whatsapp?.displayNumber}</span>
            </div>
            <p><strong className="text-navy dark:text-white">Client:</strong> {submittedData.fullName} ({submittedData.email})</p>
            <p><strong className="text-navy dark:text-white">Service:</strong> {submittedData.service} &bull; Scope: {submittedData.scope}</p>
            <p className="truncate"><strong className="text-navy dark:text-white">Brief:</strong> {submittedData.message}</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="mt-2 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-pharma dark:hover:text-emerald-400 underline underline-offset-4 transition cursor-pointer"
        >
          &larr; Submit Another Study Brief
        </button>
      </div>
    );
  }

  // ── Input / select shared styles ────────────────────────────────────────────
  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl border ${
      hasError ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-white/10'
    } bg-white dark:bg-[#070E1C] text-navy dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-pharma dark:focus:border-emerald-400 focus:ring-2 focus:ring-pharma/20 outline-none transition text-sm`;

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit(submitEnquiry)} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Dr. John Doe"
            {...register('fullName')}
            className={inputClass(errors.fullName)}
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1.5">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="johndoe@institution.edu"
            {...register('email')}
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            aria-required="true"
            placeholder="+91 98765 43210"
            {...register('phone')}
            className={inputClass(errors.phone)}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone.message}</p>}
        </div>

        {/* Organization */}
        <div>
          <label htmlFor="organization" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
            Organization / University
          </label>
          <input
            id="organization"
            type="text"
            placeholder="University / Biotech Corp"
            {...register('organization')}
            className={inputClass(false)}
          />
        </div>
      </div>

      {/* Service */}
      <div className="mt-6">
        <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
          Service Interested In <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          {...register('service')}
          className={inputClass(errors.service)}
        >
          <option value="" disabled>Select a computational service</option>
          {services.map((s) => (
            <option key={s.title} value={s.title} className="bg-white dark:bg-[#0A1220] text-navy dark:text-white">
              {s.title}
            </option>
          ))}
        </select>
        {errors.service && <p className="text-red-500 text-xs mt-1.5">{errors.service.message}</p>}
      </div>

      {/* Simulation Duration / Project Scope (replaces Basic/Standard/Premium) */}
      <div className="mt-6">
        <label htmlFor="scope" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
          Simulation Duration / Project Scope <span className="text-red-500">*</span>
        </label>
        <select
          id="scope"
          {...register('scope')}
          className={inputClass(errors.scope)}
        >
          <option value="" disabled>Select duration or scope</option>
          {scopeOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white dark:bg-[#0A1220] text-navy dark:text-white">
              {opt.label}
            </option>
          ))}
        </select>
        {errors.scope && <p className="text-red-500 text-xs mt-1.5">{errors.scope.message}</p>}
      </div>

      {/* Message */}
      <div className="mt-6">
        <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-2">
          Study Brief &amp; System Parameters <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Please describe your target macromolecule (PDB ID / sequence), number of ligand structures, desired simulation duration (50–500 ns), or any additional analyses (MM-GBSA, PCA, FEL)."
          {...register('message')}
          className={inputClass(errors.message) + ' resize-vertical'}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message.message}</p>}
      </div>

      {/* General error message */}
      {submitError && (
        <div className="mt-5 flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-xs text-red-600 dark:text-red-400">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 w-full bg-gradient-to-r from-[#25D366] via-teal-600 to-pharma hover:from-[#1EBE5D] hover:to-teal-700 text-white py-4 px-6 rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Formatting Protocol Brief &amp; Launching WhatsApp…</span>
          </>
        ) : (
          <>
            <WhatsAppIcon className="w-5 h-5" />
            <span>Send Enquiry to WhatsApp (+ Email Backup)</span>
          </>
        )}
      </button>
      <p className="mt-3 text-center text-[11px] text-gray-500 dark:text-gray-400">
        ⚡ Formats your parameters automatically &amp; opens directly into WhatsApp chat
      </p>
    </form>
  );
}
