import {CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL} from '../data/agencyData';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              Kestrel Digital
            </a>
            <p className="mt-1.5 text-sm text-slate-600">
              Custom websites ($5 – $10) and mobile apps ($50 – $100).
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#capabilities" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Capabilities
            </a>
            <a href="#portfolio" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Portfolio
            </a>
            <a href="#testimonials" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {new Date().getFullYear()} Kestrel Digital Inc.</span>
            <span aria-hidden="true">·</span>
            <span>New Delhi, India · Kathmandu, Nepal · Austin, TX · Toronto, ON</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors font-mono tabular-nums"
            >
              WhatsApp: {WHATSAPP_NUMBER}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-slate-900 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            <a href="#top" className="hover:text-slate-900 transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
