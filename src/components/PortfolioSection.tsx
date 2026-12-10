import {useMemo, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/agencyData';
import {ResilientImage} from './ResilientImage';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Web Platforms',
  'Mobile Apps',
  'Enterprise Systems',
];

export function PortfolioSection({onSelectProject}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800 mb-2">Portfolio Showcase</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              Selected web and mobile launches built for measurable operational impact.
            </h2>
          </div>

          {/* Interactive segmented filter controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const isHeroLead = activeCategory === 'All Work' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors duration-150 ${
                  isHeroLead ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View case study for ${project.title}`}
                  className={`block overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                    isHeroLead ? 'lg:col-span-7 aspect-4/3 lg:aspect-auto lg:h-full' : 'aspect-4/3 w-full'
                  }`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isHeroLead ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div>
                    {/* Clean unboxed metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.platform}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-blue-800 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 font-mono text-xs sm:text-sm font-medium text-blue-800 tabular-nums">
                      {project.headlineMetric}
                    </p>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">{project.client}</span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
