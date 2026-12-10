import {useEffect, useState, type FormEvent} from 'react';
import {AlertCircle, CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Send} from 'lucide-react';
import {
  CONTACT_EMAIL,
  STUDIO_OFFICES,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
  type ProjectScope,
} from '../data/agencyData';

interface ContactSectionProps {
  selectedScope: ProjectScope;
  prefillNote: string;
  onScopeChange: (scope: ProjectScope) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
  submit?: string;
}

interface SubmittedInquiry {
  referenceId: string;
  recipient: string;
  deliveryMode: 'smtp_sent' | 'direct_handoff';
  name: string;
  email: string;
  company: string;
  scope: ProjectScope;
  budget: string;
  brief: string;
  submittedAt: string;
}

const SCOPES: ProjectScope[] = [
  'Web Application',
  'Mobile App (iOS & Android)',
  'End-to-End Product',
  'System Modernization',
];

const BUDGET_RANGES = [
  '$5 – $10 (Website)',
  '$50 – $100 (Mobile App)',
  '$55 – $110 (Website + App)',
  'Custom Quote',
];

const SCOPE_DEFAULT_BUDGET: Record<ProjectScope, string> = {
  'Web Application': '$5 – $10 (Website)',
  'Mobile App (iOS & Android)': '$50 – $100 (Mobile App)',
  'End-to-End Product': '$55 – $110 (Website + App)',
  'System Modernization': '$50 – $100 (Mobile App)',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailtoHref(inquiry: SubmittedInquiry): string {
  const subject = encodeURIComponent(
    `Project Inquiry (${inquiry.referenceId}): ${inquiry.scope} — ${inquiry.name}`,
  );
  const body = encodeURIComponent(
    [
      `Reference: ${inquiry.referenceId}`,
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Company: ${inquiry.company}`,
      `Scope: ${inquiry.scope}`,
      `Rate / Budget: ${inquiry.budget}`,
      '',
      'Project Brief:',
      inquiry.brief,
    ].join('\n'),
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

function buildWhatsAppHref(inquiry: SubmittedInquiry): string {
  const message = encodeURIComponent(
    [
      `Hello, I submitted a project inquiry (${inquiry.referenceId}):`,
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Company: ${inquiry.company}`,
      `Scope: ${inquiry.scope}`,
      `Rate / Budget: ${inquiry.budget}`,
      `Brief: ${inquiry.brief}`,
    ].join('\n'),
  );
  return `${WHATSAPP_URL}?text=${message}`;
}

export function ContactSection({
  selectedScope,
  prefillNote,
  onScopeChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState(SCOPE_DEFAULT_BUDGET[selectedScope]);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    setBudget(SCOPE_DEFAULT_BUDGET[selectedScope]);
  }, [selectedScope]);

  useEffect(() => {
    if (prefillNote) {
      setBrief((current) => (current.trim().length === 0 ? prefillNote : current));
      setSubmitted(null);
    }
  }, [prefillNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (brief.trim().length < 15) {
      nextErrors.brief =
        'Please share a brief overview of your project goals (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          scope: selectedScope,
          budget,
          brief: brief.trim(),
        }),
      });

      const payload = (await response.json()) as Partial<SubmittedInquiry> & {error?: string};
      if (!response.ok || !payload.referenceId) {
        setErrors({
          submit: payload.error || 'Unable to submit your inquiry right now. Please try again.',
        });
        return;
      }

      const confirmed: SubmittedInquiry = {
        referenceId: payload.referenceId,
        recipient: payload.recipient || CONTACT_EMAIL,
        deliveryMode: payload.deliveryMode || 'direct_handoff',
        name: payload.name || name.trim(),
        email: payload.email || email.trim(),
        company: payload.company || company.trim() || 'Independent / Not specified',
        scope: (payload.scope as ProjectScope) || selectedScope,
        budget: payload.budget || budget,
        brief: payload.brief || brief.trim(),
        submittedAt:
          payload.submittedAt ||
          new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
      };

      try {
        const existingRaw = localStorage.getItem('kestrel_inquiries');
        const existing = existingRaw ? (JSON.parse(existingRaw) as SubmittedInquiry[]) : [];
        localStorage.setItem(
          'kestrel_inquiries',
          JSON.stringify([confirmed, ...existing].slice(0, 5)),
        );
      } catch {
        // Ignore storage quota errors in restricted browsers
      }

      setSubmitted(confirmed);
    } catch {
      setErrors({
        submit: `Network error while sending inquiry. You can also email ${CONTACT_EMAIL} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Context & Pricing / Studio Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-blue-800 mb-2">Start a Conversation</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
                Tell us what you are building.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                All project inquiries go directly to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-slate-900 underline underline-offset-4 hover:text-blue-800"
                >
                  {CONTACT_EMAIL}
                </a>
                . Transparent fixed packages start at{' '}
                <span className="font-mono font-medium text-slate-900">$5 – $10</span> for custom
                websites and{' '}
                <span className="font-mono font-medium text-slate-900">$50 – $100</span> for mobile
                apps.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div>
                  <div className="text-xs font-medium text-slate-500 mb-1.5">Direct Inquiry Email</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 text-base font-medium text-slate-900 hover:text-blue-800 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-blue-800 shrink-0" aria-hidden="true" />
                    <span className="break-all">{CONTACT_EMAIL}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-500 mb-1.5">WhatsApp</div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-slate-900 hover:text-blue-800 transition-colors font-mono tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-blue-800 shrink-0" aria-hidden="true" />
                    <span>{WHATSAPP_NUMBER}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {STUDIO_OFFICES.map((office) => (
                  <div key={office.city} className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      <span>{office.city}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-snug">{office.address}</p>
                    <p className="text-xs text-slate-500">{office.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3 text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Inquiry prepared — Reference {submitted.referenceId}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      {submitted.deliveryMode === 'smtp_sent' ? (
                        <>
                          Your <span className="font-medium">{submitted.scope}</span> inquiry was
                          sent directly to{' '}
                          <span className="font-medium">{submitted.recipient}</span>. We will reply
                          to <span className="font-medium">{submitted.email}</span> within one
                          business day.
                        </>
                      ) : (
                        <>
                          Your <span className="font-medium">{submitted.scope}</span> brief has been
                          logged for <span className="font-medium">{submitted.recipient}</span>.
                          Click below to deliver a copy straight from your email app as well.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Recipient</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{submitted.recipient}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Package Rate</dt>
                    <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                      {submitted.budget}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Organization</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{submitted.company}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Reply Email</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{submitted.email}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Submitted Brief</dt>
                    <dd className="mt-1 text-slate-700 leading-relaxed">{submitted.brief}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
                  >
                    <span>Send via Email App</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={buildWhatsAppHref(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                  >
                    <MessageCircle className="w-4 h-4 text-blue-800" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                  >
                    Send Another Project Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {errors.submit && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.submit}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Full Name <span className="text-blue-800">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                      }}
                      placeholder="Jordan Mercer"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                        errors.name
                          ? 'border-red-500 focus:ring-red-600'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Work Email <span className="text-blue-800">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                      }}
                      placeholder="jordan@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-600'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Company or Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Operations Inc."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white rounded-lg border border-slate-300 hover:border-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>

                {/* Interactive Service Scope Selector */}
                <fieldset>
                  <legend className="block text-sm font-medium text-slate-900 mb-2">
                    Primary Engagement Scope
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SCOPES.map((scope) => {
                      const active = selectedScope === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onScopeChange(scope)}
                          className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                            active
                              ? 'bg-blue-800 text-white border-blue-800'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Package Rate / Budget Range */}
                <fieldset>
                  <legend className="block text-sm font-medium text-slate-900 mb-2">
                    Package Rate &amp; Budget
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BUDGET_RANGES.map((range) => {
                      const active = budget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudget(range)}
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Project Brief */}
                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Project Goals &amp; Timeline <span className="text-blue-800">*</span>
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((prev) => ({...prev, brief: undefined}));
                    }}
                    placeholder="Briefly describe your website ($5–$10) or app ($50–$100) requirements, target launch window, and key features..."
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={errors.brief ? 'contact-brief-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                      errors.brief
                        ? 'border-red-500 focus:ring-red-600'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  />
                  {errors.brief && (
                    <p
                      id="contact-brief-error"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Dispatched directly to {CONTACT_EMAIL}.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
                  >
                    <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
