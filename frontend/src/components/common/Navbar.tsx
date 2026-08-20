import React, { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { Menu, X, ShoppingBag, MapPin, Phone, Sparkles, Home } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useCart } from '../../context/CartContext';

interface NavbarProps {
  onOpenBooking?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { getCartCount, setIsCartOpen } = useCart();
  const cartCount = getCartCount();

  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({ left: 0, width: 0, opacity: 0 });

  const navLinks = [
    { id: 'hero', name: 'Home', href: '#hero', icon: Home },
    { id: 'about', name: 'Heritage', href: '#about' },
    { id: 'ritual', name: 'The Ritual', href: '#ritual' },
    { id: 'featured', name: 'Signatures', href: '#featured' },
    { id: 'menu', name: 'Full Menu', href: '#menu' },
    { id: 'services', name: 'Services', href: '#services' },
    { id: 'gallery', name: 'Gallery', href: '#gallery' },
    { id: 'testimonials', name: 'Reviews', href: '#testimonials' },
    { id: 'contact', name: 'Hours & Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      if (window.scrollY < 150) {
        setActiveSection('hero');
        return;
      }

      const sections = ['about', 'ritual', 'featured', 'menu', 'services', 'gallery', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updatePill = () => {
      const activeEl = linkRefs.current[activeSection];
      const containerEl = navContainerRef.current;
      if (activeEl && containerEl) {
        const containerRect = containerEl.getBoundingClientRect();
        const activeRect = activeEl.getBoundingClientRect();
        setPillStyle({
          left: activeRect.left - containerRect.left,
          width: activeRect.width,
          opacity: 1,
        });
      } else {
        setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSection]);

  return (
    <>
      {/* Floating Pill Glass Navbar Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-5 transition-all duration-500">
        <nav className={cn(
          "max-w-7xl mx-auto rounded-full transition-all duration-500 px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between border select-none",
          isScrolled
            ? "bg-espresso-950/92 backdrop-blur-2xl border-white/15 shadow-2xl shadow-black/80"
            : "bg-espresso-900/75 backdrop-blur-xl border-white/10 shadow-lg shadow-black/40"
        )}>
          {/* Suwaitham Logo & Brand Identity */}
          <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-copper-400/60 group-hover:border-copper-300 group-hover:scale-105 transition-all shadow-md shadow-copper-500/20 shrink-0 bg-espresso-950">
              <img
                src={siteConfig.logo}
                alt="Suwaitham Café & Bakery Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-white group-hover:text-copper-300 transition-colors">
                  {siteConfig.name}
                </span>
                <span className="text-[11px] text-copper-400 font-serif italic hidden xl:inline">
                  ({siteConfig.tamilName})
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-copper-400 uppercase font-sans -mt-0.5 hidden sm:inline">
                {siteConfig.tagline} • A Taste of Tamil Nadu
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Smooth Sliding Glass Oval Pill */}
          <div
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-1 relative px-1 py-1 rounded-full bg-white/[0.02] border border-white/5"
          >
            {/* Smooth Sliding Glass Oval Pill Background */}
            <div
              className="absolute top-1 bottom-1 rounded-full bg-gradient-to-r from-copper-500/30 via-amber-500/25 to-copper-500/30 border border-copper-400/60 backdrop-blur-md shadow-[0_0_18px_rgba(226,135,67,0.4)] pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />

            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const IconComp = link.icon;
              return (
                <a
                  key={link.id}
                  ref={(el) => (linkRefs.current[link.id] = el)}
                  href={link.href}
                  className={cn(
                    "text-[11px] font-medium tracking-wider uppercase transition-colors duration-300 relative px-3 py-1.5 rounded-full flex items-center gap-1.5 z-10 whitespace-nowrap",
                    isActive
                      ? "text-white font-semibold"
                      : "text-cafe-300/80 hover:text-white hover:bg-white/5"
                  )}
                >
                  {IconComp && <IconComp className={cn("w-3.5 h-3.5", isActive ? "text-copper-300" : "text-cafe-400")} />}
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Cart Icon Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-cafe-200 hover:text-white transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-copper-400"
              aria-label="Open Tasting Tray"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-copper-500 text-espresso-950 font-mono text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Reserve Table CTA */}
            <div className="hidden sm:block">
              <Button
                variant="gold"
                size="sm"
                onClick={() => onOpenBooking && onOpenBooking()}
                leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Reserve Table
              </Button>
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-espresso-950/95 backdrop-blur-2xl animate-fadeIn">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-copper-400 shrink-0">
                <img
                  src={siteConfig.logo}
                  alt="Suwaitham Café & Bakery Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-widest text-white">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] text-copper-400 uppercase tracking-widest font-sans">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full bg-white/10 text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-5">
            {navLinks.map((link) => {
              const IconComp = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-serif font-medium text-cafe-100 hover:text-copper-300 transition-colors py-2 border-b border-white/5 flex items-center gap-3"
                >
                  {IconComp && <IconComp className="w-5 h-5 text-copper-400" />}
                  {link.name}
                </a>
              );
            })}

            <div className="mt-6 flex flex-col gap-3">
              <Button
                variant="gold"
                size="lg"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenBooking) onOpenBooking();
                }}
                className="w-full"
              >
                Reserve a Table
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                leftIcon={<ShoppingBag className="w-4 h-4" />}
                className="w-full"
              >
                View Tasting Tray ({cartCount})
              </Button>
            </div>

            <div className="mt-auto pt-6 text-xs text-cafe-400 space-y-2 border-t border-white/5">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-copper-400 shrink-0" />
                {siteConfig.address.full}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-copper-400 shrink-0" />
                {siteConfig.phone}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
