import {useEffect} from 'react';
import {ArrowRight, X} from 'lucide-react';
import type {PortfolioProject, ProjectScope} from '../data/agencyData';
import {ResilientImage} from './ResilientImage';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (scope: ProjectScope, projectTitle: string) => void;
}

export function CaseStudyModal({project, onClose, onRequestSimilar}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.timeline}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Header & primary metric */}
          <div>
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance"
            >
              {project.title}
            </h2>
            <p className="mt-2 font-mono text-sm font-medium text-blue-800 tabular-nums">
              {project.headlineMetric}
            </p>
          </div>

          {/* 4:3 media preview */}
          <div className="aspect-4/3 sm:aspect-16/9 w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quantified outcomes row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-slate-200">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                  {outcome.value}
                </div>
                <div className="mt-1 text-xs text-slate-600">{outcome.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 mb-2">
                01. The Operational Bottleneck
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 mb-2">
                02. What We Engineered
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Technology stack & CTA footer */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-1">Production Stack</div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-800 font-mono">
                {project.techStack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestSimilar(project.scopeMatch, project.title)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
