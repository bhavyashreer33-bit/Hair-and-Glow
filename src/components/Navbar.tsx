import React, {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BotanicalSprig, SalonLogo} from './BotanicalElements';

interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

const NAV_LINKS: NavLinkItem[] = [
  {label: 'Home', href: '#home', id: 'home'},
  {label: 'About Us', href: '#about', id: 'about'},
  {label: 'Services', href: '#services', id: 'services'},
  {label: 'Bridal Studio', href: '#bridal', id: 'bridal'},
  {label: 'Gallery', href: '#gallery', id: 'gallery'},
  {label: 'Reviews', href: '#reviews', id: 'reviews'},
  {label: 'Contact', href: '#contact', id: 'contact'},
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#F3EBDB]/95 backdrop-blur-md border-b border-[#D4C9B3]/80 shadow-[0_2px_18px_rgba(61,59,47,0.05)]'
          : 'bg-[#F3EBDB]/90 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Original Hair & Glow Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="shrink-0 focus-visible:rounded-full"
          aria-label="Hair & Glow Salon & Spa Home"
        >
          <SalonLogo variant="header" />
        </a>

        {/* Zone 2: Refined Editorial Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#3D3B2F]'
                    : 'text-[#67614D] hover:text-[#3D3B2F]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#646A4A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            onClick={handleLinkClick}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[12px] sm:text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 shadow-xs"
          >
            <span>Book Appointment</span>
            <BotanicalSprig className="w-3.5 h-3.5 opacity-90 hidden sm:block" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4C9B3] text-[#3D3B2F] hover:bg-[#E3D8BE]/60 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden bg-[#F3EBDB] border-t border-[#D4C9B3] px-6 py-5 shadow-md"
          aria-label="Mobile Navigation"
        >
          <ul className="flex flex-col divide-y divide-[#D4C9B3]/60">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`block py-3 text-[15px] font-medium tracking-[0.03em] transition-colors ${
                    activeId === item.id ? 'text-[#646A4A]' : 'text-[#3D3B2F]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-2 border-t border-[#D4C9B3]/70">
            <a
              href="#booking"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-sm font-medium tracking-[0.05em] transition-colors"
            >
              <span>Book Appointment</span>
              <BotanicalSprig className="w-4 h-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
