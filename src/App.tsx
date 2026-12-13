import {useState} from 'react';
import {ServiceAudience} from './data/salonData';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {BeautyExperienceSection} from './components/BeautyExperienceSection';
import {BridalStudioSection} from './components/BridalStudioSection';
import {GallerySection} from './components/GallerySection';
import {ReviewsSection} from './components/ReviewsSection';
import {ContactSection} from './components/ContactSection';
import {BookingSection, PrefilledBooking} from './components/BookingSection';
import {Footer} from './components/Footer';

export default function App() {
  const [activeAudience, setActiveAudience] = useState<ServiceAudience>('women');
  const [highlightedCategoryId, setHighlightedCategoryId] = useState<string | null>(null);
  const [prefilledBooking, setPrefilledBooking] = useState<PrefilledBooking | null>(null);

  const handleNavigateToService = (audience: ServiceAudience, categoryId?: string) => {
    setActiveAudience(audience);
    if (categoryId) {
      setHighlightedCategoryId(categoryId);
    }

    // Scroll smoothly to the targeted service category card or section top
    requestAnimationFrame(() => {
      const targetEl = categoryId
        ? document.getElementById(`service-cat-${categoryId}`)
        : document.getElementById('services');
      const fallbackEl = document.getElementById('services');
      (targetEl || fallbackEl)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleSelectForBooking = (
    audience: ServiceAudience,
    categoryName: string,
    serviceName: string
  ) => {
    setPrefilledBooking({
      audience,
      categoryName,
      serviceName,
      token: Date.now(),
    });
    document.getElementById('booking')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="min-h-screen bg-[#F3EBDB] text-[#3D3B2F] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection
          activeAudience={activeAudience}
          onAudienceChange={setActiveAudience}
          highlightedCategoryId={highlightedCategoryId}
          onSelectForBooking={handleSelectForBooking}
        />
        <BeautyExperienceSection onNavigateToService={handleNavigateToService} />
        <BridalStudioSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
        <BookingSection prefill={prefilledBooking} />
      </main>

      <Footer onNavigateToService={handleNavigateToService} />
    </div>
  );
}
