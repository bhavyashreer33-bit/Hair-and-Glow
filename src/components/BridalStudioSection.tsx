import React from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {
  BRIDAL_LUXURY_PACKAGES,
  BRIDAL_MAKEUP_SERVICES,
  buildBridalEnquiryMessage,
  buildWhatsAppUrl,
} from '../data/salonData';
import {BotanicalBranchArt, BotanicalSprig, WaveDivider} from './BotanicalElements';

/**
 * Strictly text-only luxury Bridal Studio section.
 * Zero photographs, model images, or bridal image galleries.
 */
export const BridalStudioSection: React.FC = () => {
  const mainEnquiryUrl = buildWhatsAppUrl(buildBridalEnquiryMessage());

  return (
    <section id="bridal" className="relative bg-[#F3EBDB]">
      <WaveDivider fill="#5A6143" variant="top-rolling" />

      <div className="relative overflow-hidden bg-[#5A6143] text-[#FAF6ED] py-16 sm:py-20 lg:py-24">
        {/* Subtle decorative botanical line art only (zero photos) */}
        <BotanicalBranchArt className="hidden xl:block pointer-events-none absolute -right-6 top-10 w-56 h-72 text-[#F3EBDB]/12" />
        <BotanicalBranchArt
          flip
          className="hidden xl:block pointer-events-none absolute -left-8 bottom-8 w-52 h-64 text-[#F3EBDB]/10"
        />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] text-[#E6DFCF] uppercase mb-3">
              <span>Bridal Studio</span>
              <BotanicalSprig className="w-3.5 h-3.5" />
            </div>

            <h2 className="font-serif font-normal text-[#FAF6ED] text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.1]">
              Your Special Moments Deserve{' '}
              <span className="italic text-[#E3D8BE]">Exceptional Beauty.</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.8] text-[#EAE4D6] max-w-[54ch] mx-auto">
              Thoughtfully curated bridal artistry and pre-bridal luxury packages tailored
              to celebrate every ceremony—from engagement and sangeet to wedding day and
              reception.
            </p>
          </div>

          {/* Ornamental hairline rule */}
          <div className="my-12 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-20 sm:w-32 bg-[#F3EBDB]/25" />
            <BotanicalSprig className="w-4 h-4 text-[#E3D8BE]" />
            <span className="h-px w-20 sm:w-32 bg-[#F3EBDB]/25" />
          </div>

          {/* Two Editorial Text Columns: Bridal Makeup Services & Luxury Bridal Packages */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Bridal & Occasion Makeup Artistry */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.5}}
              className="lg:col-span-7"
            >
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#F3EBDB]/25">
                <h3 className="font-serif text-[28px] sm:text-[30px] text-[#FAF6ED]">
                  Bridal &amp; Occasion <span className="italic">Makeup</span>
                </h3>
                <span className="text-[12px] tracking-[0.06em] text-[#E3D8BE] whitespace-nowrap">
                  Contact us for pricing
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BRIDAL_MAKEUP_SERVICES.map((service) => {
                  const waHref = buildWhatsAppUrl(buildBridalEnquiryMessage(service.name));
                  return (
                    <a
                      key={service.name}
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-5 rounded-2xl bg-[#4E5539]/70 hover:bg-[#454C32] border border-[#F3EBDB]/18 hover:border-[#E3D8BE]/45 transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-[22px] leading-snug text-[#FAF6ED]">
                            {service.name}
                          </h4>
                          <ArrowUpRight className="w-4 h-4 text-[#E3D8BE] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="mt-2 text-[13.5px] leading-[1.65] text-[#E3DCCD]">
                          {service.note}
                        </p>
                      </div>
                      <span className="mt-4 pt-3 border-t border-[#F3EBDB]/15 text-[11.5px] tracking-[0.08em] uppercase text-[#E3D8BE]">
                        Enquire via WhatsApp
                      </span>
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* Luxury Bridal Packages: Gold, Diamond, Platinum */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.5, delay: 0.08}}
              className="lg:col-span-5"
            >
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#F3EBDB]/25">
                <h3 className="font-serif text-[28px] sm:text-[30px] text-[#FAF6ED]">
                  Luxury <span className="italic">Packages</span>
                </h3>
                <span className="text-[12px] tracking-[0.06em] text-[#E3D8BE] whitespace-nowrap">
                  Bespoke Curations
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {BRIDAL_LUXURY_PACKAGES.map((pkg) => {
                  const waHref = buildWhatsAppUrl(buildBridalEnquiryMessage(pkg.name));
                  return (
                    <div
                      key={pkg.name}
                      className="p-6 rounded-2xl bg-[#F3EBDB] text-[#3D3B2F] border border-[#E3D8BE]"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-serif italic text-[16px] text-[#A56140] tabular-nums">
                            {pkg.tier}
                          </span>
                          <h4 className="font-serif text-[24px] leading-snug text-[#3D3B2F]">
                            {pkg.name}
                          </h4>
                        </div>
                      </div>
                      <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#67614D]">
                        {pkg.summary}
                      </p>
                      <div className="mt-4 pt-3.5 border-t border-[#D4C9B3] flex items-center justify-between gap-3">
                        <span className="text-[12px] italic text-[#67614D]">
                          Contact us for pricing.
                        </span>
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-medium tracking-[0.06em] text-[#646A4A] hover:text-[#3D3B2F] transition-colors whitespace-nowrap"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Primary Bridal Consultation CTA */}
          <div className="mt-14 pt-10 border-t border-[#F3EBDB]/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[14.5px] text-[#EAE4D6] text-center sm:text-left max-w-xl">
              Planning a wedding or family celebration in Belagavi? Connect with Hair &amp;
              Glow Salon &amp; Spa to discuss bridal dates, trials, and custom package
              details.
            </p>
            <a
              href={mainEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F3EBDB] hover:bg-[#FAF6ED] text-[#3D3B2F] text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#646A4A]" />
              <span>Enquire for Bridal Booking</span>
            </a>
          </div>
        </div>
      </div>

      <WaveDivider fill="#5A6143" variant="bottom-rolling" />
    </section>
  );
};
