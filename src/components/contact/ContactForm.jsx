import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import { services } from '../../data/services';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../data/emailjsConfig';

const schema = z.object({
  fullName:     z.string().min(2, 'Name must be at least 2 characters'),
  email:        z.string().email('Please enter a valid email'),
  phone:        z.string().min(10, 'Phone number must be at least 10 digits').optional().or(z.literal('')),
  organization: z.string().optional(),
  service:      z.string().min(1, 'Please select a service'),
  plan:         z.string().min(1, 'Please select a plan'),
  message:      z.string().min(10, 'Message must be at least 10 characters'),
});

const planOptions = [
  { value: 'basic',    label: 'Basic'    },
  { value: 'standard', label: 'Standard' },
  { value: 'premium',  label: 'Premium'  },
  { value: 'custom',   label: 'Custom Quote' },
];

// Check if real EmailJS keys are configured
const isEmailJSConfigured =
  EMAILJS_CONFIG.SERVICE_ID  !== 'YOUR_SERVICE_ID'  &&
  EMAILJS_CONFIG.TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_CONFIG.PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY';

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
      service:      '',
      plan:         searchParams.get('plan') || '',
      message:      '',
    },
  });

  async function submitEnquiry(data) {
    setSubmitError('');

    if (!isEmailJSConfigured) {
      // ── Dev / placeholder mode ──────────────────────────────────────────────
      // Log the data so you can verify the form works while keys aren't set up
      console.table({
        Name:         data.fullName,
        Email:        data.email,
        Phone:        data.phone || '—',
        Organisation: data.organization || '—',
        Service:      data.service,
        Plan:         data.plan,
        Message:      data.message,
      });

      // Simulate a short delay so the loading state is visible
      await new Promise((r) => setTimeout(r, 1000));
      setIsSuccess(true);
      reset();
      return;
    }

    // ── Live EmailJS send ───────────────────────────────────────────────────
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name:    data.fullName,
          from_email:   data.email,
          reply_to:     data.email,
          phone:        data.phone        || 'Not provided',
          organization: data.organization || 'Not provided',
          service:      data.service,
          plan:         data.plan,
          message:      data.message,
        },
        EMAILJS_CONFIG.PUBLIC_KEY,
      );

      setIsSuccess(true);
      reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setSubmitError(
        'Sorry, something went wrong sending your enquiry. Please email us directly at contact@growmax.com'
      );
    }
  }

  // ── Success screen ──────────────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4">
        <CheckCircle2 className="w-14 h-14 text-green-500" />
        <h3 className="text-xl font-bold text-green-800">Enquiry Submitted!</h3>
        <p className="text-green-700">
          Thank you! We've received your enquiry and will get back to you within 24 hours.
        </p>
        {!isEmailJSConfigured && (
          <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
            ⚠️ <strong>Dev mode:</strong> EmailJS keys not configured yet — form data was logged to the browser console only.
          </p>
        )}
        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="mt-2 px-6 py-2 rounded-lg bg-pharma text-white font-semibold hover:bg-pharma-dark transition"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  // ── Input / select shared styles ────────────────────────────────────────────
  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-lg border ${
      hasError ? 'border-red-500' : 'border-gray-300'
    } focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition text-ink bg-white`;

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit(submitEnquiry)} noValidate>

      {/* Config warning banner (only visible in dev) */}
      {!isEmailJSConfigured && (
        <div className="mb-6 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-500" />
          <span>
            <strong>EmailJS not configured yet.</strong> Submissions will be logged to the console only.{' '}
            <a
              href="https://www.emailjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              Set up EmailJS →
            </a>{' '}
            then update <code className="bg-amber-100 px-1 rounded">src/data/emailjsConfig.js</code>.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-navy mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="John Doe"
            {...register('fullName')}
            className={inputClass(errors.fullName)}
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register('email')}
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1.5">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register('phone')}
            className={inputClass(errors.phone)}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Organization */}
        <div>
          <label htmlFor="organization" className="block text-sm font-medium text-navy mb-1.5">
            Organization / Institution
          </label>
          <input
            id="organization"
            type="text"
            placeholder="University / Company"
            {...register('organization')}
            className={inputClass(false)}
          />
        </div>
      </div>

      {/* Service */}
      <div className="mt-6">
        <label htmlFor="service" className="block text-sm font-medium text-navy mb-1.5">
          Service Interested In <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          {...register('service')}
          className={inputClass(errors.service)}
        >
          <option value="" disabled>Select a service</option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>{s.title}</option>
          ))}
        </select>
        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
      </div>

      {/* Plan */}
      <div className="mt-6">
        <label htmlFor="plan" className="block text-sm font-medium text-navy mb-1.5">
          Preferred Plan <span className="text-red-500">*</span>
        </label>
        <select
          id="plan"
          {...register('plan')}
          className={inputClass(errors.plan)}
        >
          <option value="" disabled>Select a plan</option>
          {planOptions.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
        {errors.plan && <p className="text-red-500 text-xs mt-1">{errors.plan.message}</p>}
      </div>

      {/* Message */}
      <div className="mt-6">
        <label htmlFor="message" className="block text-sm font-medium text-navy mb-1.5">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your project — protein system, simulation length, number of ligands, etc."
          {...register('message')}
          className={inputClass(errors.message) + ' resize-vertical'}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      {/* General error */}
      {submitError && (
        <div className="mt-4 flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-500" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full bg-pharma text-white py-3 rounded-lg font-semibold hover:bg-pharma-dark transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending Enquiry…
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
