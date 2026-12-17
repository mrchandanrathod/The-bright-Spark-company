import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export type SectionId = 'home' | 'services' | 'work' | 'about' | 'pricing' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'about', label: 'About Us' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (section: SectionId) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] sm:w-[calc(100%-48px)] md:w-[calc(100%-64px)] max-w-6xl">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-3 px-4 sm:px-7 lg:px-8 py-2 lg:py-2.5 rounded-full bg-surface-container-low/85 backdrop-blur-2xl border border-pure-white/15 shadow-xl"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label={siteConfig.brandName}
          className="inline-flex items-center shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="inline-flex items-center justify-center w-[152px] sm:w-[176px] h-[46px] sm:h-[52px] rounded-full overflow-hidden bg-[#1a1918] border border-pure-white/20 shadow-sm">
            <img
              src={siteConfig.logoUrl}
              alt={siteConfig.brandName}
              className="w-full h-full object-cover object-center scale-105"
            />
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-label-lg text-pure-white/80">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'text-pure-white font-semibold transition-colors'
                    : 'hover:text-pure-white transition-colors'
                }
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden sm:inline-flex px-5 py-2 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full bg-pure-white/10 border border-pure-white/20 text-pure-white flex items-center justify-center hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden mt-3 p-5 rounded-xl bg-surface-container-low/95 backdrop-blur-2xl border border-pure-white/20 shadow-2xl space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`block px-4 py-3 rounded-lg font-body text-body-md transition-colors ${
                  isActive
                    ? 'bg-primary/15 text-pure-white font-semibold border border-primary/30'
                    : 'text-on-surface-variant hover:text-pure-white hover:bg-pure-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="block text-center w-full py-3 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
