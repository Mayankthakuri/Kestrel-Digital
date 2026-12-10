import {ArrowUpRight} from 'lucide-react';
import {CAPABILITIES, type ProjectScope} from '../data/agencyData';

interface CapabilitiesProps {
  onSelectScope: (scope: ProjectScope) => void;
}

export function Capabilities({onSelectScope}: CapabilitiesProps) {
  return (
    <section id="capabilities" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-blue-800 mb-2">Core Capabilities</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
            Dedicated engineering across web, mobile, and cloud infrastructure.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Every engagement pairs senior product designers directly with full-stack engineers—no
            hand-offs to junior subcontractors or disconnected agency silos.
          </p>
        </div>

        {/* Asymmetric 3-column bento layout (2+1 / 1+2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.id}
              className={`flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 hover:border-slate-300 transition-colors duration-150 ${
                cap.featured ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-medium text-blue-800 tabular-nums">
                      {cap.number}
                    </span>
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {cap.priceRange}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    Timeline: {cap.typicalTimeline}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
                  {cap.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {cap.summary}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                  {cap.deliverables.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectScope(cap.scopeMatch)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
                >
                  <span>Scope this service</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
