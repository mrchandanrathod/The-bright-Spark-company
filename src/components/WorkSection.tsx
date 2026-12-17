import { useRef } from 'react';
import { PORTFOLIO_PLACEHOLDERS, type PortfolioPlaceholderItem } from '../data/studioData';

interface WorkSectionProps {
  onSelectProject: (project: PortfolioPlaceholderItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleSlide = (direction: -1 | 1) => {
    sliderRef.current?.scrollBy({ left: direction * 400, behavior: 'smooth' });
  };

  return (
    <section id="work" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <div className="flex items-center justify-between gap-4 mb-10">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
          Our Work
        </h2>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => handleSlide(-1)}
            className="w-10 h-10 rounded-full bg-pure-white/5 border border-pure-white/15 text-pure-white hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => handleSlide(1)}
            className="w-10 h-10 rounded-full bg-pure-white/5 border border-pure-white/15 text-pure-white hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        id="work-slider"
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 no-scrollbar scroll-smooth pb-2"
      >
        {PORTFOLIO_PLACEHOLDERS.map((project) => (
          <article
            key={project.id}
            className="w-[85%] sm:w-[48%] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start p-6 rounded-lg bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 flex flex-col gap-5 hover:border-primary/40 transition-colors"
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="aspect-[4/3] w-full rounded bg-surface-container-low/70 border border-dashed border-pure-white/25 flex flex-col items-center justify-center gap-2 p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
            >
              <span className="font-mono text-label-sm text-on-surface-variant">
                {project.slotLabel}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-primary/70">
                Placeholder Slot
              </span>
            </button>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-label-sm text-primary">{project.category}</p>
                <h3 className="font-headline text-headline-sm text-pure-white truncate">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-label-lg text-primary underline underline-offset-4 shrink-0 hover:text-pure-white transition-colors cursor-pointer"
              >
                {project.ctaLabel}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
