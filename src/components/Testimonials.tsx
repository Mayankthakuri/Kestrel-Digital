import {ArrowUpRight} from 'lucide-react';
import {CLIENT_TESTIMONIALS, PORTFOLIO_PROJECTS, type PortfolioProject} from '../data/agencyData';

interface TestimonialsProps {
  onOpenProject: (project: PortfolioProject) => void;
}

export function Testimonials({onOpenProject}: TestimonialsProps) {
  const handleCaseStudyClick = (projectId: string) => {
    const matched = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (matched) {
      onOpenProject(matched);
    }
  };

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800 mb-2">Client Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              What product and operations leaders say after shipping with us.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Every quote below is tied directly to a shipped production system and measurable
            business outcome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CLIENT_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-5">
                  <span>{item.sector}</span>
                  <span className="font-mono text-blue-800 font-medium tabular-nums">
                    {item.outcomeStatement}
                  </span>
                </div>

                <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="font-display text-base font-semibold text-slate-900">
                    {item.authorName}
                  </div>
                  <div className="text-sm text-slate-600">
                    {item.authorRole}, {item.organization}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{item.beforeContext}</div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCaseStudyClick(item.projectId)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
