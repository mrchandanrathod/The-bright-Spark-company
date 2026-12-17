import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function HeroSection({ onStartProject, onExploreWork }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[640px] sm:min-h-[720px] flex items-center justify-center text-center py-36 px-6 md:px-12 overflow-hidden bg-surface"
    >
      {!imgFailed && (
        <img
          src={siteConfig.heroImageUrl}
          alt="Ultrawide monitor and laptop in a dark luxury studio"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center grayscale-[85%] contrast-105 brightness-[0.45]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/55" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(226,96,67,0.06),_transparent_65%)]" />
      <div className="relative z-10 max-w-4xl mx-auto w-full space-y-6">
        <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
          {siteConfig.tagline}
        </p>
        <h1 className="font-headline text-display-lg-mobile sm:text-[48px] sm:leading-[54px] md:text-display-lg text-pure-white text-balance">
          We Build Digital Experiences That Move Businesses{' '}
          <span className="italic text-primary">Forward.</span>
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 pt-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onStartProject();
            }}
            className="px-8 py-4 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity"
          >
            Start a Project
          </a>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onExploreWork();
            }}
            className="px-8 py-4 rounded-full border border-pure-white/30 text-pure-white text-label-lg hover:border-primary transition-colors"
          >
            Explore Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
