import React from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Star} from 'lucide-react';
import {SALON_INFO} from '../data/salonData';
import {BotanicalBranchArt, BotanicalSprig, ResilientImage} from './BotanicalElements';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F3EBDB] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Subtle botanical line illustration echoing the Pinterest left margin motif */}
      <BotanicalBranchArt
        flip
        className="hidden xl:block pointer-events-none absolute -left-8 bottom-8 w-44 h-60 text-[#B8AE99]/55"
      />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 xl:col-span-5 flex flex-col items-start"
          >
            <h1 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2.75rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.015em]">
              Where Beauty{' '}
              <span className="italic font-normal text-[#646A4A] block sm:inline">
                Meets
              </span>{' '}
              Elegance.
            </h1>

            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#67614D] max-w-[44ch]">
              Discover professional hair styling, luxurious skin treatments and relaxing
              beauty experiences at Hair &amp; Glow.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[13px] font-medium tracking-[0.07em] whitespace-nowrap transition-all duration-200 shadow-xs hover:shadow-md"
              >
                <span>Book Appointment</span>
                <BotanicalSprig className="w-4 h-4 opacity-90" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#646A4A]/55 hover:border-[#4E5439] hover:bg-[#646A4A]/8 text-[#3D3B2F] text-[13px] font-medium tracking-[0.07em] whitespace-nowrap transition-all duration-200"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#646A4A]" />
              </a>
            </div>

            {/* Verified Google Rating Proof */}
            <a
              href="#reviews"
              className="mt-9 pt-6 border-t border-[#D4C9B3] w-full max-w-sm flex items-center justify-between gap-4 group"
              aria-label="Rated 4.8 out of 5 based on 519 Google Reviews"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-[26px] leading-none text-[#3D3B2F] tabular-nums">
                    {SALON_INFO.googleRating}/5
                  </span>
                  <span
                    className="inline-flex items-center gap-0.5 text-[#A56140]"
                    aria-hidden="true"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#67614D] group-hover:text-[#3D3B2F] transition-colors">
                  <span className="font-medium text-[#3D3B2F] tabular-nums">
                    {SALON_INFO.googleReviewCount}
                  </span>{' '}
                  Google Reviews · Belagavi
                </p>
              </div>
              <span className="text-[12px] tracking-[0.08em] text-[#646A4A] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                Read Reviews →
              </span>
            </a>
          </motion.div>

          {/* Right Sculptural Campaign Visual */}
          <motion.div
            initial={{opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 xl:col-span-7 relative"
          >
            {/* Subtle organic warm backdrop accent behind the sculpted photo */}
            <div
              className="absolute -inset-3 sm:-inset-5 organic-hero-frame bg-[#E3D8BE]/70 -rotate-2 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-1.5 sm:-inset-2.5 organic-hero-frame border border-[#C6BBA4]/70 rotate-1 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative organic-hero-frame overflow-hidden aspect-[4/3] shadow-[0_24px_60px_-20px_rgba(61,59,47,0.22)] bg-[#E3D8BE]">
              <ResilientImage
                src={SALON_INFO.heroImageSrc}
                alt="Woman with long glossy healthy waves styled at Hair & Glow Salon & Spa Belagavi"
                loading="eager"
                fallbackTitle="Hair & Glow Salon & Spa"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
