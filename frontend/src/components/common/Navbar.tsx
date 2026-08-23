import React, { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { Menu, X, ShoppingBag, MapPin, Phone, Sparkles, Home, Zap, UtensilsCrossed } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useCart } from '../../context/CartContext';

interface NavbarProps {
  onOpenBooking?: () => void;
  onOpenOrder?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenOrder }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { getCartCount, setIsCartOpen } = useCart();
  const cartCount = getCartCount();

  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navLinks = [
    { id: 'hero', name: 'Home', href: '#hero', icon: Home },
    { id: 'about', name: 'Heritage', href: '#about' },
    { id: 'menu', name: 'Menu', href: '#menu' },
    { id: 'services', name: 'Services', href: '#services' },
    { id: 'gallery', name: 'Gallery', href: '#gallery' },
    { id: 'contact', name: 'Hours & Contact', href: '#contact' },
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);

          if (window.scrollY < 120) {
            setActiveSection('hero');
            ticking = false;
            return;
          }

          const sections = ['about', 'featured', 'menu', 'services', 'gallery', 'testimonials', 'contact'];
          const scrollPosition = window.scrollY + 160;

          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPosition >= top && scrollPosition < top + height) {
                if (section === 'featured') {
                  setActiveSection('menu');
                } else if (section === 'testimonials') {
                  setActiveSection('contact');
                } else {
                  setActiveSection(section);
                }
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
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
        setPillStyle(prev => ({ ...prev, opacity: 0 }));
      }
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSection]);

  const handleOrderClick = () => {
    if (cartCount > 0) {
      if (onOpenOrder) onOpenOrder();
      else setIsCartOpen(true);
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <>
      {/* Floating Pill Glass Navbar Header (Increased size by 5%) */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3.5 sm:px-6 pt-3 sm:pt-4 transition-all duration-300">
        <nav
          className={cn(
            'max-w-7xl mx-auto rounded-full transition-all duration-300 px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3 flex items-center justify-between border select-none',
            isScrolled
              ? 'bg-espresso-950/94 backdrop-blur-2xl border-white/20 shadow-2xl shadow-black/85'
              : 'bg-espresso-900/80 backdrop-blur-xl border-white/15 shadow-xl shadow-black/50'
          )}
        >
          {/* Suvaitham Logo & Brand Identity */}
          <a href="#hero" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 pl-1">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-copper-400/70 group-hover:border-copper-300 group-hover:scale-105 transition-all shadow-md shadow-copper-500/25 shrink-0 bg-espresso-950">
              <img
                src={siteConfig.logo}
                alt="Suvaitham Café & Bakery Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-serif text-base sm:text-lg lg:text-xl font-bold tracking-widest text-white group-hover:text-copper-300 transition-colors">
                  {siteConfig.name}
                </span>
                <span className="text-[11px] text-copper-400 font-serif italic hidden xl:inline">
                  ({siteConfig.tamilName})
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-copper-400 uppercase font-sans -mt-0.5 hidden sm:inline font-medium">
                {siteConfig.tagline} • A Taste of Tamil Nadu
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Ultra-Fast Sliding Glass Oval Pill */}
          <div
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 relative px-1 py-1 rounded-full bg-white/[0.03] border border-white/10"
          >
            {/* Ultra-Fast Smooth Sliding Glass Oval Pill Background */}
            <div
              className="absolute top-1 bottom-1 rounded-full bg-gradient-to-r from-copper-500/35 via-amber-500/30 to-copper-500/35 border border-copper-400/70 backdrop-blur-md shadow-[0_0_20px_rgba(226,135,67,0.45)] pointer-events-none transition-all duration-150 ease-out"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />

            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              const IconComp = link.icon;
              return (
                <a
                  key={link.id}
                  ref={el => (linkRefs.current[link.id] = el)}
                  href={link.href}
                  className={cn(
                    'text-[11px] xl:text-xs font-medium tracking-wider uppercase transition-colors duration-150 relative px-3 xl:px-3.5 py-1.5 xl:py-2 rounded-full flex items-center gap-1 z-10 whitespace-nowrap',
                    isActive
                      ? 'text-white font-bold'
                      : 'text-cafe-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  {IconComp && (
                    <IconComp className={cn('w-3.5 h-3.5', isActive ? 'text-copper-300' : 'text-cafe-400')} />
                  )}
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right Action Icons & Primary CTAs */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 pr-1 sm:pr-2">
            {/* Tasting Tray / Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={cn(
                'relative p-2 sm:p-2.5 rounded-full border transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-copper-400 flex items-center gap-1.5',
                cartCount > 0
                  ? 'bg-copper-500/20 border-copper-400/60 text-copper-300 shadow-md shadow-copper-500/25'
                  : 'bg-white/5 hover:bg-white/10 border-white/15 text-cafe-200 hover:text-white'
              )}
              aria-label="Open Tasting Tray"
              title="View your Tasting Tray"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-copper-500 text-espresso-950 font-mono text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Quick ⚡ Order Now Button */}
            <div className="hidden sm:block">
              <button
                onClick={handleOrderClick}
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-copper-500 via-amber-500 to-copper-500 hover:from-copper-400 hover:via-amber-400 hover:to-copper-400 text-espresso-950 font-sans font-bold text-xs shadow-md shadow-copper-500/30 hover:shadow-copper-500/45 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 tracking-wide whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5 fill-espresso-950" />
                <span>Order Now</span>
              </button>
            </div>

            {/* Reserve Table Secondary CTA */}
            <div className="hidden xl:block">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onOpenBooking && onOpenBooking()}
                leftIcon={<Sparkles className="w-3.5 h-3.5 text-copper-400" />}
                className="text-xs py-1.5 px-3 border-white/15 bg-white/5 hover:bg-white/10 font-medium whitespace-nowrap"
              >
                Book Table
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
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-espresso-950/98 backdrop-blur-2xl animate-fadeIn">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-copper-400 shrink-0">
                <img
                  src={siteConfig.logo}
                  alt="Suvaitham Café & Bakery Logo"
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

          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
            {/* Mobile Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pb-4 border-b border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOrderClick();
                }}
                className="py-3 px-3 rounded-2xl bg-gradient-to-r from-copper-500 to-amber-500 text-espresso-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-copper-500/25"
              >
                <Zap className="w-4 h-4 fill-espresso-950" />
                <span>⚡ Order Now</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenBooking) onOpenBooking();
                }}
                className="py-3 px-3 rounded-2xl bg-white/10 border border-white/15 text-white font-medium text-xs flex items-center justify-center gap-1.5"
              >
                <UtensilsCrossed className="w-4 h-4 text-copper-400" />
                <span>Book Table</span>
              </button>
            </div>

            {/* Navigation Links */}
            {navLinks.map(link => {
              const IconComp = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-serif font-medium text-cafe-100 hover:text-copper-300 transition-colors py-2 border-b border-white/5 flex items-center gap-3"
                >
                  {IconComp && <IconComp className="w-4 h-4 text-copper-400" />}
                  {link.name}
                </a>
              );
            })}

            <div className="mt-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                leftIcon={<ShoppingBag className="w-4 h-4" />}
                className="w-full text-xs"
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
