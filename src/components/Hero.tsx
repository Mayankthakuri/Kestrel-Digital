import {ArrowRight} from 'lucide-react';
import {HERO_IMAGE, STUDIO_METRICS} from '../data/agencyData';
import {ResilientImage} from './ResilientImage';

interface HeroProps {
  onScheduleCall: () => void;
}

export function Hero({onScheduleCall}: HeroProps) {
  return (
    <section id="top" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left proposition column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-slate-500 mb-4">
              India, Nepal, US &amp; Canada · Web &amp; Mobile Product Engineering
            </p>

            <h1 className="font-display font-semibold text-slate-900 text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] tracking-tight text-balance">
              Websites and mobile apps engineered for reliable growth.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              We partner with product teams and founders to design, build, and launch custom web
              platforms, native iOS &amp; Android apps, and resilient cloud backends that hold up
              under real customer traffic.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScheduleCall}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
              >
                Explore Portfolio
              </a>
            </div>
          </div>

          {/* Right visual carrier matching column height */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Kestrel Digital Engineering Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column track record strip below the split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums tracking-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
