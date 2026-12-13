import React from 'react';
import {Instagram, MapPin, MessageCircle, Phone} from 'lucide-react';
import {OPENING_HOURS, SALON_INFO, ServiceAudience} from '../data/salonData';
import {SalonLogo} from './BotanicalElements';

interface FooterProps {
  onNavigateToService: (audience: ServiceAudience, categoryId?: string) => void;
}

/**
 * Refined Warm Taupe (#8E7B62) footer directly mirroring the Pinterest template's
 * grounded final band below the terracotta booking section.
 */
export const Footer: React.FC<FooterProps> = ({onNavigateToService}) => {
  const handleServiceJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    audience: ServiceAudience,
    categoryId?: string
  ) => {
    e.preventDefault();
    onNavigateToService(audience, categoryId);
  };

  return (
    <footer className="bg-[#8E7B62] text-[#FAF6ED] pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF6ED]/20">
          {/* Column 1: Original Brand Logo, Description & Tagline */}
          <div className="lg:col-span-4">
            <SalonLogo variant="footer" />

            <p className="mt-4 text-[14px] leading-[1.75] text-[#F3EBDB]/90 max-w-[34ch]">
              A serene beauty and wellness destination in Belagavi offering expert hair
              styling, Hydra Facials, bridal beauty, and relaxing spa care.
            </p>

            <p className="mt-4 font-serif italic text-[20px] text-[#FAF6ED]">
              &ldquo;{SALON_INFO.tagline}&rdquo;
            </p>

            {/* Social / Quick Circle Icons matching Verdeo Atelier footer circles */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hair & Glow Salon & Spa on Instagram"
                className="w-9 h-9 rounded-full border border-[#FAF6ED]/40 hover:bg-[#FAF6ED] hover:text-[#3D3B2F] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SALON_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Hair & Glow Salon & Spa"
                className="w-9 h-9 rounded-full border border-[#FAF6ED]/40 hover:bg-[#FAF6ED] hover:text-[#3D3B2F] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SALON_INFO.telHref}
                aria-label="Call Hair & Glow Salon & Spa"
                className="w-9 h-9 rounded-full border border-[#FAF6ED]/40 hover:bg-[#FAF6ED] hover:text-[#3D3B2F] flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hair & Glow Salon & Spa on Google Maps"
                className="w-9 h-9 rounded-full border border-[#FAF6ED]/40 hover:bg-[#FAF6ED] hover:text-[#3D3B2F] flex items-center justify-center transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#F3EBDB]/80 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#FAF6ED]/90">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#bridal" className="hover:text-white transition-colors">
                  Bridal Studio
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#F3EBDB]/80 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#FAF6ED]/90">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleServiceJump(e, 'women', 'w-haircut')}
                  className="hover:text-white transition-colors"
                >
                  Women&apos;s Hair Styling &amp; Cuts
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleServiceJump(e, 'women', 'w-hydra-facial')}
                  className="hover:text-white transition-colors"
                >
                  Hydra Facial &amp; Korean Facial
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleServiceJump(e, 'women', 'w-permanent-hair-treatment')}
                  className="hover:text-white transition-colors"
                >
                  Keratin, Botox &amp; Nano Plastia
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleServiceJump(e, 'women', 'w-hair-spa')}
                  className="hover:text-white transition-colors"
                >
                  Hair Spa &amp; Relaxing Therapies
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleServiceJump(e, 'men', 'm-hair')}
                  className="hover:text-white transition-colors"
                >
                  Men&apos;s Grooming &amp; Skincare
                </a>
              </li>
              <li>
                <a href="#bridal" className="hover:text-white transition-colors">
                  Bridal Makeup &amp; Luxury Packages
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Opening Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#F3EBDB]/80 mb-4">
              Visit &amp; Hours
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#FAF6ED]/90">
              <li>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SALON_INFO.location}
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.telHref}
                  className="hover:text-white tabular-nums transition-colors"
                >
                  Phone: {SALON_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-white transition-colors"
                >
                  View on Google Maps · Get Directions
                </a>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-[#FAF6ED]/20 text-[12.5px] text-[#F3EBDB]/90 space-y-1">
              <p className="font-medium text-[#FAF6ED]">Opening Hours</p>
              <p className="tabular-nums">
                Tue – Sun: {OPENING_HOURS[0].hours}
              </p>
              <p>Monday: Closed</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#F3EBDB]/85">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.name}, Belagavi. All rights reserved.
          </p>
          <p className="font-serif italic text-[15px] text-[#FAF6ED]">
            {SALON_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
