import React from 'react';
import { TestimonialItem } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Star, Quote, CheckCircle2, MapPin } from 'lucide-react';

export interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
}) => {
  // Duplicate items for seamless, infinite looping
  const loopedItems = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative bg-espresso-950 overflow-hidden border-t border-white/5">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-copper-500/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 mb-12">
        <SectionHeading
          eyebrow="Guest Impressions"
          title="Echoes of Madras Hospitality"
          subtitle="Reflections from our campus regulars, visiting food critics, and patrons who cherish slow South Indian coffee & bakery culture."
          align="center"
        />
      </div>

      {/* Infinite Continuous Horizontal Sliding Marquee Track (Non-Stop Animation) */}
      <div className="relative w-full marquee-mask overflow-hidden py-4">
        <div className="flex gap-6 animate-marquee select-none">
          {loopedItems.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className="w-[360px] sm:w-[420px] shrink-0 glass-card p-7 sm:p-8 rounded-3xl flex flex-col justify-between relative border border-white/10 shadow-xl bg-espresso-900/85 backdrop-blur-md"
            >
              <Quote className="w-10 h-10 text-copper-500/20 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1.5 mb-5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-copper-400 font-mono ml-2 font-semibold">
                    5.0 / 5.0
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-cafe-100/90 font-serif italic leading-relaxed mb-6">
                  "{item.review}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-white/10">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-copper-400/40 shrink-0 shadow-md"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-copper-500 flex items-center justify-center text-espresso-950 font-serif font-bold shrink-0">
                    {item.name[0]}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-serif text-sm text-white font-medium truncate">
                      {item.name}
                    </h4>
                    <span className="inline-flex items-center gap-0.5 text-[9px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded-full border border-emerald-500/30 shrink-0">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                    </span>
                  </div>
                  {item.role && (
                    <p className="text-[11px] text-cafe-400 font-light truncate mt-0.5">
                      {item.role}
                    </p>
                  )}
                  {item.location && (
                    <p className="text-[10px] text-copper-400/90 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-2.5 h-2.5" /> {item.location}
                    </p>
                  )}
                </div>

                {item.date && (
                  <span className="text-[10px] text-cafe-500/80 font-mono shrink-0 hidden sm:inline-block">
                    {item.date}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
