import { SERVICES_DATA, type ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white mb-10">
        Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES_DATA.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelectService(service)}
            className="text-left p-7 rounded-lg bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 space-y-4 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-primary text-3xl" aria-hidden="true">
              {service.icon}
            </span>
            <h3 className="font-headline text-headline-sm text-pure-white">{service.title}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{service.summary}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
