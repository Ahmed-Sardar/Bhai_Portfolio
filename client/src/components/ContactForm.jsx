import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contact } from '../data/profile';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
};

const FIELD_IDS = {
  name: 'contact-name',
  email: 'contact-email',
  phone: 'contact-phone',
  subject: 'contact-subject',
  message: 'contact-message',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+()\-.\s]{7,30}$/;

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className="mt-2 text-xs leading-5 text-red-700">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const isSubmittingRef = useRef(false);

  const isSubmitting = status === 'submitting';

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({ ...previous, [name]: value }));

    setFieldErrors((previous) => {
      if (!previous[name]) {
        return previous;
      }

      const next = { ...previous };
      delete next[name];
      return next;
    });

    if (feedback) {
      setFeedback('');
      setStatus('idle');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const clientErrors = validate(values);

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus('error');
      setFeedback('Please review the highlighted fields and try again.');

      const firstInvalidField = Object.keys(FIELD_IDS).find((field) => clientErrors[field]);
      if (firstInvalidField) {
        document.getElementById(FIELD_IDS[firstInvalidField])?.focus();
      }
      return;
    }

    isSubmittingRef.current = true;
    setFieldErrors({});
    setFeedback('');
    setStatus('submitting');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
        signal: controller.signal,
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.status === 422 && payload?.errors) {
        setFieldErrors(payload.errors);
        setStatus('error');
        setFeedback(payload.message || 'Please review the highlighted fields and try again.');
        return;
      }

      if (!response.ok || !payload?.success) {
        setStatus('error');
        setFeedback(
          payload?.message ||
            'Your message could not be sent right now. Please try again or email Saud directly at saud.sardar20689@gmail.com.'
        );
        return;
      }

      if (payload.delivered === true) {
        setValues(INITIAL_VALUES);
        setStatus('success');
        setFeedback(payload.message);
      } else {
        setStatus('error');
        setFeedback(
          'Your message was not confirmed as sent. Please try again or email Saud directly at saud.sardar20689@gmail.com.'
        );
      }
    } catch (error) {
      setStatus('error');
      setFeedback(
        error?.name === 'AbortError'
          ? 'The request took too long. Please try again or email Saud directly at saud.sardar20689@gmail.com.'
          : 'Could not reach the server. Please check your connection or email Saud directly at saud.sardar20689@gmail.com.'
      );
    } finally {
      isSubmittingRef.current = false;
      window.clearTimeout(timeout);
    }
  };

  const inputClass = (field) =>
    `field-input mt-2 ${fieldErrors[field] ? '!border-red-700 focus:!border-red-700 focus:!ring-red-700/15' : ''}`;

  const describedBy = (field) => (fieldErrors[field] ? `contact-${field}-error` : undefined);

  return (
    <div className="relative bg-white p-6 text-charcoal before:absolute before:left-0 before:top-0 before:h-1 before:w-24 before:bg-gold sm:p-9 lg:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[2rem] font-semibold leading-tight text-navy sm:text-[2.25rem]">
            {contact.form.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-charcoal/60">{contact.form.note}</p>
        </div>
        <span
          className="hidden shrink-0 font-display text-3xl font-medium text-gold/45 sm:block"
          aria-hidden="true"
        >
          SS
        </span>
      </div>

      <form
        className="mt-8 space-y-6"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="field-label">
              Full Name <span className="text-gold-dark">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your full name"
              value={values.name}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClass('name')}
              aria-invalid={fieldErrors.name ? 'true' : undefined}
              aria-describedby={describedBy('name')}
            />
            <FieldError id="contact-name-error" message={fieldErrors.name} />
          </div>

          <div>
            <label htmlFor="contact-email" className="field-label">
              Email Address <span className="text-gold-dark">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClass('email')}
              aria-invalid={fieldErrors.email ? 'true' : undefined}
              aria-describedby={describedBy('email')}
            />
            <FieldError id="contact-email-error" message={fieldErrors.email} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className="field-label">
              Phone Number <span className="font-normal normal-case tracking-normal text-charcoal/40">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={30}
              placeholder="+91"
              value={values.phone}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClass('phone')}
              aria-invalid={fieldErrors.phone ? 'true' : undefined}
              aria-describedby={describedBy('phone')}
            />
            <FieldError id="contact-phone-error" message={fieldErrors.phone} />
          </div>

          <div>
            <label htmlFor="contact-subject" className="field-label">
              Subject <span className="font-normal normal-case tracking-normal text-charcoal/40">(optional)</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={150}
              placeholder="Business opportunity, collaboration..."
              value={values.subject}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClass('subject')}
              aria-invalid={fieldErrors.subject ? 'true' : undefined}
              aria-describedby={describedBy('subject')}
            />
            <FieldError id="contact-subject-error" message={fieldErrors.subject} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="contact-message" className="field-label">
              Message <span className="text-gold-dark">*</span>
            </label>
            <span className="text-[11px] tabular-nums text-charcoal/40" aria-hidden="true">
              {values.message.length} / 3000
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            placeholder="Tell me about the opportunity or question."
            value={values.message}
            onChange={handleChange}
            disabled={isSubmitting}
            className={`${inputClass('message')} resize-y`}
            aria-invalid={fieldErrors.message ? 'true' : undefined}
            aria-describedby={describedBy('message')}
          />
          <FieldError id="contact-message-error" message={fieldErrors.message} />
        </div>

        <div
          className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>

        {feedback ? (
          <div
            role={status === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={`flex gap-3 border px-4 py-3.5 text-[13px] leading-6 ${
              status === 'success'
                ? 'border-emerald-700/20 bg-emerald-50 text-emerald-900'
                : 'border-red-700/20 bg-red-50 text-red-800'
            }`}
          >
            {status === 'success' ? (
              <CheckCircle2 size={17} className="mt-1 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle size={17} className="mt-1 shrink-0" aria-hidden="true" />
            )}
            <p>{feedback}</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send
                  size={15}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
          <p className="max-w-[240px] text-xs leading-5 text-charcoal/45">{contact.form.privacy}</p>
        </div>
      </form>
    </div>
  );
}
