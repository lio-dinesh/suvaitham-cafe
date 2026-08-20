import React from 'react';
import { ServiceItem } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Coffee, Flame, Sparkles, Wifi, Gift, PackageCheck, Check, ArrowUpRight } from 'lucide-react';

export interface ServicesSectionProps {
  services: ServiceItem[];
  onInquireService?: (serviceTitle: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Coffee,
  Flame,
  Sparkles,
  Wifi,
  Gift,
  PackageCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onInquireService,
}) => {
  return (
    <section id="services" className="py-24 sm:py-32 relative bg-espresso-950 overflow-hidden border-t border-white/5">
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-copper-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Bespoke Hospitality"
          title="Specialties & South Indian Services"
          subtitle="From morning tiffin rituals to live brass davara filter coffee counters for prestigious family weddings and intimate celebrations."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Sparkles;

            return (
              <article
                key={service.id}
                className="group glass-card rounded-3xl p-8 flex flex-col justify-between glass-card-hover border-white/5 hover:border-copper-400/40"
              >
                <div>
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-copper-500 to-copper-600 flex items-center justify-center text-espresso-950 group-hover:scale-110 transition-all duration-300 shadow-md shadow-copper-500/20">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {service.badge && (
                      <Badge variant="gold" size="sm">
                        {service.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-2xl text-white font-medium mb-3 group-hover:text-copper-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-cafe-300/80 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-8 border-t border-white/5 pt-5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-cafe-200/90 font-light">
                        <Check className="w-3.5 h-3.5 text-copper-400 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inquire Action Button */}
                <button
                  onClick={() => onInquireService && onInquireService(service.title)}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-copper-500 hover:text-espresso-950 text-xs font-semibold uppercase tracking-wider text-cafe-200 transition-all flex items-center justify-center gap-1.5 group/btn border border-white/10"
                >
                  <span>Inquire / Book Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
