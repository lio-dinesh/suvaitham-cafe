import React, { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, CheckCircle2, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#070504] border-t border-white/10 pt-20 pb-12 text-cafe-300 relative overflow-hidden">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-copper-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Col 1 & 2: Brand Identity & Philosophy */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-copper-400/80 shrink-0 bg-espresso-950 shadow-md shadow-copper-500/20">
                <img
                  src={siteConfig.logo}
                  alt="Suwaitham Café & Bakery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-2xl font-bold tracking-widest text-white">
                    {siteConfig.name}
                  </span>
                  <span className="text-xs text-copper-400 font-serif italic">
                    ({siteConfig.tamilName})
                  </span>
                </div>
                <span className="text-[10px] tracking-[0.22em] text-copper-400 uppercase font-sans">
                  {siteConfig.tagline} • A Taste of Tamil Nadu
                </span>
              </div>
            </div>

            <p className="text-sm text-cafe-300/80 leading-relaxed max-w-sm">
              "{siteConfig.motto}" Celebrating the authentic spirit of South Indian filter kaapi, slow-fermented tiffin, 4 PM hot bajjis, and oven-fresh bakery puffs.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cafe-300 hover:text-white hover:border-copper-400 hover:bg-copper-500 hover:text-espresso-950 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cafe-300 hover:text-white hover:border-copper-400 hover:bg-copper-500 hover:text-espresso-950 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cafe-300 hover:text-white hover:border-copper-400 hover:bg-copper-500 hover:text-espresso-950 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="hover:text-copper-300 transition-colors">Our Heritage</a></li>
              <li><a href="#ritual" className="hover:text-copper-300 transition-colors">The Tamil Nadu Ritual</a></li>
              <li><a href="#featured" className="hover:text-copper-300 transition-colors">Our Signatures</a></li>
              <li><a href="#menu" className="hover:text-copper-300 transition-colors">Full Tasting Menu</a></li>
              <li><a href="#services" className="hover:text-copper-300 transition-colors">Services & Catering</a></li>
              <li><a href="#gallery" className="hover:text-copper-300 transition-colors">Atmosphere Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-copper-300 transition-colors">Guest Reviews</a></li>
            </ul>
          </div>

          {/* Col 4: Timings & Location */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wide">
              Flagship Sanctuary
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-copper-400 shrink-0 mt-1" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-copper-400 shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-copper-400 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-copper-400 shrink-0 mt-1" />
                <div>
                  <p>{siteConfig.hours.morningTiffin}</p>
                  <p className="text-copper-300">{siteConfig.hours.eveningTea}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 5: The Kaapi Dispatch */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wide">
              The Kaapi Dispatch
            </h4>
            <p className="text-xs text-cafe-300/80 leading-relaxed">
              Subscribe to receive weekly single-estate micro-lot releases, bakery specials, and festival sweet box announcements.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Nandri! You are now subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-copper-500 text-espresso-950 hover:bg-copper-400 transition-colors"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-cafe-400/60">
                  No spam. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cafe-400/70">
          <p>© {new Date().getFullYear()} {siteConfig.name} ({siteConfig.tamilName}) {siteConfig.tagline}. Handcrafted with pride in Chennai.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-cafe-200 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#about" className="hover:text-cafe-200 transition-colors">Hospitality Terms</a>
            <span>•</span>
            <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-cafe-200 transition-colors">
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
