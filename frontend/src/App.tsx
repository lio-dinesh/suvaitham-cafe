import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './sections/HeroSection';
import { RitualSection } from './sections/RitualSection';
import { AboutSection } from './sections/AboutSection';
import { FeaturedMenuSection } from './sections/FeaturedMenuSection';
import { MenuSection } from './sections/MenuSection';
import { ServicesSection } from './sections/ServicesSection';
import { GallerySection } from './sections/GallerySection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/common/Footer';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { ScrollToTop } from './components/common/ScrollToTop';
import { CartDrawer } from './components/cart/CartDrawer';
import { FloatingCartButton } from './components/cart/FloatingCartButton';
import { apiService } from './services/api';
import { MenuItem, ServiceItem, GalleryItem, TestimonialItem } from './types';
import { Skeleton } from './components/ui/Skeleton';

export function AppContent() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [menuRes, featuredRes, servicesRes, galleryRes, testimonialsRes] = await Promise.all([
          apiService.getMenu(),
          apiService.getFeaturedMenu(),
          apiService.getServices(),
          apiService.getGallery(),
          apiService.getTestimonials(),
        ]);

        if (menuRes.data) setMenuItems(menuRes.data);
        if (featuredRes.data) setFeaturedItems(featuredRes.data);
        if (servicesRes.data) setServices(servicesRes.data);
        if (galleryRes.data) setGallery(galleryRes.data);
        if (testimonialsRes.data) setTestimonials(testimonialsRes.data);
      } catch (err) {
        console.error('Data initialization error:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadInitialData();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-espresso-950 text-cafe-100 flex flex-col relative selection:bg-copper-600 selection:text-white">
      {/* Top Floating Glass Navigation */}
      <Navbar onOpenBooking={() => scrollTo('contact')} />

      {/* Main Experience Flow */}
      <main className="flex-1">
        <HeroSection
          onExploreMenu={() => scrollTo('menu')}
          onReserveTable={() => scrollTo('contact')}
        />

        <RitualSection />

        <AboutSection />

        {isLoading ? (
          <section className="py-24 max-w-7xl mx-auto px-6">
            <Skeleton className="h-10 w-48 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Skeleton className="h-80 w-full" />
              <Skeleton className="h-80 w-full" />
              <Skeleton className="h-80 w-full" />
            </div>
          </section>
        ) : (
          <>
            <FeaturedMenuSection
              items={featuredItems.length > 0 ? featuredItems : menuItems.slice(0, 6)}
              onViewAllMenu={() => scrollTo('menu')}
            />

            <MenuSection items={menuItems} />

            <ServicesSection
              services={services}
              onInquireService={() => scrollTo('contact')}
            />

            <GallerySection items={gallery} />

            <TestimonialsSection testimonials={testimonials} />

            <ContactSection />
          </>
        )}
      </main>

      {/* Global Interactive Elements */}
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <FloatingCartButton />
      <CartDrawer onProceedInquiry={() => scrollTo('contact')} />
    </div>
  );
}

export function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
