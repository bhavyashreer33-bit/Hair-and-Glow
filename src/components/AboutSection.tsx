import React from 'react';
import {motion} from 'motion/react';
import {ABOUT_HIGHLIGHTS, SALON_INFO} from '../data/salonData';
import {BotanicalBranchArt, BotanicalSprig, ResilientImage} from './BotanicalElements';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F3EBDB] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle botanical illustration on right margin matching Verdeo Atelier "Our Story" */}
      <BotanicalBranchArt className="hidden lg:block pointer-events-none absolute right-2 bottom-2 w-56 h-72 text-[#B8AE99]/55" />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Real Hair & Glow Salon Photograph in organic contour */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 relative"
          >
            <div
              className="absolute -inset-3 organic-about-frame bg-[#E3D8BE]/75 rotate-2 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative organic-about-frame overflow-hidden aspect-[4/5] shadow-[0_18px_48px_-18px_rgba(61,59,47,0.22)] bg-[#E3D8BE]">
              <ResilientImage
                src={SALON_INFO.aboutImageSrc}
                alt="Serene botanical entrance and haircare showcase inside Hair & Glow Salon & Spa in Belagavi"
                loading="lazy"
                fallbackTitle="Hair & Glow Salon & Spa Interior"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 text-center text-[12px] tracking-[0.06em] text-[#67614D]">
              Inside Hair &amp; Glow Salon &amp; Spa · Belagavi
            </p>
          </motion.div>

          {/* Right Column: Editorial Story & Highlights */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] text-[#646A4A] uppercase mb-3">
              <span>About Us</span>
              <BotanicalSprig className="w-3.5 h-3.5" />
            </div>

            <h2 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.12]">
              Discover the Beauty{' '}
              <span className="italic text-[#646A4A]">of Hair &amp; Glow</span>
            </h2>

            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#67614D] max-w-[58ch]">
              Hair &amp; Glow is a professional beauty destination in Belagavi,
              specializing in expert hair styling, Hydra Facials and premium beauty
              treatments. From hair transformations and skincare to relaxing spa
              therapies and bridal beauty, we provide services designed to help you
              look and feel your best.
            </p>

            {/* Clean editorial 2-column highlight list (no pills, fine hairline dividers) */}
            <div className="mt-8 pt-6 border-t border-[#D4C9B3] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
              {ABOUT_HIGHLIGHTS.map((highlight, index) => (
                <div
                  key={highlight}
                  className="flex items-baseline gap-3 py-1.5 border-b border-[#D4C9B3]/60"
                >
                  <span className="font-serif italic text-[15px] text-[#A56140] tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#3D3B2F]">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.09em] text-[#3D3B2F] hover:text-[#646A4A] border-b border-[#3D3B2F]/40 hover:border-[#646A4A] pb-1 transition-colors"
              >
                <span>EXPLORE OUR SERVICE MENU</span>
                <span aria-hidden="true">›</span>
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.09em] text-[#67614D] hover:text-[#3D3B2F] pb-1 transition-colors"
              >
                <span>TOUR OUR SALON</span>
                <span aria-hidden="true">›</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
