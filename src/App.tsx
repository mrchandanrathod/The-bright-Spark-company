import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FeatureMarquee } from './components/FeatureMarquee';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoModal, type ActiveModalState } from './components/InfoModal';
import { Navbar, type SectionId } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { BUDGET_OPTIONS, SERVICE_OPTIONS, type BudgetOption, type ServiceOption } from './utils/inquiryValidation';

const SECTION_IDS: SectionId[] = ['home', 'services', 'work', 'about', 'pricing', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [modal, setModal] = useState<ActiveModalState>(null);
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [selectionVersion, setSelectionVersion] = useState(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((section: SectionId, focusName = false) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusName) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  const handleChooseServiceAndBudget = useCallback(
    (service: ServiceOption, budget?: BudgetOption) => {
      setSelectedService(service);
      if (budget) {
        setSelectedBudget(budget);
      }
      setSelectionVersion((v) => v + 1);
      scrollToSection('contact', true);
    },
    [scrollToSection],
  );

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-surface bg-[radial-gradient(ellipse_at_top_right,_rgba(226,96,67,0.07),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(180,68,42,0.05),_transparent_55%)]">
      <Navbar activeSection={activeSection} onNavigate={(sec) => scrollToSection(sec)} />

      <main className="flex-1">
        <HeroSection
          onStartProject={() => scrollToSection('contact', true)}
          onExploreWork={() => scrollToSection('work')}
        />

        <FeatureMarquee />

        <ServicesSection onSelectService={(service) => setModal({ kind: 'service', service })} />

        <WorkSection onSelectProject={(project) => setModal({ kind: 'project', project })} />

        <AboutSection
          onOpenStory={() => setModal({ kind: 'story' })}
          onOpenCertificate={() => setModal({ kind: 'certificate' })}
        />

        <PricingSection
          onOpenAllPackages={() => setModal({ kind: 'pricing' })}
          onRequestCustomQuote={() => {
            setSelectedBudget('Custom Quotation');
            setSelectionVersion((v) => v + 1);
            scrollToSection('contact', true);
          }}
          onSelectCategory={(category) =>
            setModal({ kind: 'pricing', initialCategoryId: category.id })
          }
        />

        <ContactSection
          selectedService={selectedService}
          selectedBudget={selectedBudget}
          selectionVersion={selectionVersion}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer
        onNavigate={(sec) => scrollToSection(sec)}
        onSelectService={(service) => setModal({ kind: 'service', service })}
        onOpenPrivacy={() => setModal({ kind: 'privacy' })}
        onOpenTerms={() => setModal({ kind: 'terms' })}
        onUnconfiguredSocial={(social) => setModal({ kind: 'social', social })}
      />

      <FloatingWhatsApp selectedService={selectionVersion > 0 ? selectedService : undefined} />

      <InfoModal
        modal={modal}
        onClose={() => setModal(null)}
        onChooseServiceAndBudget={handleChooseServiceAndBudget}
      />
    </div>
  );
}
