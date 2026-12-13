import React from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, ExternalLink, Star} from 'lucide-react';
import {SALON_INFO} from '../data/salonData';
import {BotanicalBranchArt, BotanicalSprig} from './BotanicalElements';

/**
 * Editorial Google Reviews section echoing Pinterest's "KIND WORDS — What Clients Say".
 * Presents verified Google rating (4.8/5 across 519 Google Reviews), features Archana Gumaste's
 * verified Google review highlight, and never invents fake reviewer names or fabricated quotes.
 */
export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#F3EBDB] pt-10 pb-20 sm:pt-14 sm:pb-24 border-t border-[#D4C9B3]/75"
    >
      <BotanicalBranchArt
        flip
        className="hidden xl:block pointer-events-none absolute -left-8 bottom-4 w-44 h-56 text-[#B8AE99]/45"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Header & Verified Google Rating */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] text-[#646A4A] uppercase mb-2.5">
            <span>Kind Words</span>
            <BotanicalSprig className="w-3.5 h-3.5" />
          </div>

          <h2 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.12]">
            What Clients <span className="italic text-[#646A4A]">Say</span>
          </h2>

          {/* Verified Rating Summary */}
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-5 px-6 py-4 rounded-2xl bg-[#FAF6ED] border border-[#D4C9B3]">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-[34px] leading-none text-[#3D3B2F] tabular-nums">
                {SALON_INFO.googleRating} / 5
              </span>
              <div className="flex flex-col items-start">
                <span
                  className="inline-flex items-center gap-0.5 text-[#A56140]"
                  aria-label="4.8 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-[11.5px] tracking-[0.06em] uppercase text-[#67614D] mt-0.5">
                  Stars on Google
                </span>
              </div>
            </div>

            <span
              className="hidden sm:inline-block h-8 w-px bg-[#D4C9B3]"
              aria-hidden="true"
            />

            <div className="text-center sm:text-left">
              <p className="font-serif text-[22px] leading-tight text-[#3D3B2F] tabular-nums">
                {SALON_INFO.googleReviewCount} Google Reviews
              </p>
              <p className="text-[12px] text-[#67614D]">
                Verified rating for Hair &amp; Glow Salon &amp; Spa, Belagavi
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Editorial Review Cards with subtle vertical hairlines matching Verdeo Atelier */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#D4C9B3] border-y border-[#D4C9B3]">
          {/* Card 1: Featured Reviewer Highlight — Archana Gumaste */}
          <motion.article
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.45}}
            className="py-8 lg:py-10 lg:pr-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="font-serif text-[40px] leading-none text-[#A56140]/60 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <span className="text-[11.5px] tracking-[0.12em] uppercase text-[#646A4A]">
                  Featured Google Review
                </span>
              </div>

              <p className="font-serif text-[21px] leading-[1.5] text-[#3D3B2F]">
                Featured client feedback shared by{' '}
                <span className="italic">Archana Gumaste</span> on our official Google
                Reviews page for Hair &amp; Glow Salon &amp; Spa, Belagavi.
              </p>

              <p className="mt-3 text-[13.5px] leading-[1.7] text-[#67614D]">
                Read Archana Gumaste&apos;s complete review and verified experience directly
                on Google Maps.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4C9B3]/70 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-[#3D3B2F]">
                  Archana Gumaste
                </p>
                <p className="text-[12px] text-[#67614D]">Google Reviewer · Belagavi</p>
              </div>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#646A4A] hover:text-[#3D3B2F] transition-colors whitespace-nowrap"
              >
                <span>View on Google</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Card 2: Trusted Local Rating */}
          <motion.article
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.45, delay: 0.07}}
            className="py-8 lg:py-10 lg:px-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="font-serif text-[40px] leading-none text-[#A56140]/60 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <span className="text-[11.5px] tracking-[0.12em] uppercase text-[#646A4A]">
                  Verified Rating
                </span>
              </div>

              <p className="font-serif text-[21px] leading-[1.5] text-[#3D3B2F]">
                Rated <span className="italic tabular-nums">4.8 out of 5 stars</span> by{' '}
                <span className="tabular-nums">519</span> guests who have visited Hair &amp;
                Glow Salon &amp; Spa in Belagavi.
              </p>

              <p className="mt-3 text-[13.5px] leading-[1.7] text-[#67614D]">
                Every review on our Google profile is posted directly by real salon clients
                sharing their hair styling, Hydra Facial, bridal, and spa visits.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4C9B3]/70">
              <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-[#3D3B2F]">
                Google Business Profile
              </p>
              <p className="text-[12px] text-[#67614D] tabular-nums">
                4.8 / 5 Stars · 519 Verified Reviews
              </p>
            </div>
          </motion.article>

          {/* Card 3: Explore Genuine Feedback */}
          <motion.article
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.45, delay: 0.14}}
            className="py-8 lg:py-10 lg:pl-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="font-serif text-[40px] leading-none text-[#A56140]/60 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <span className="text-[11.5px] tracking-[0.12em] uppercase text-[#646A4A]">
                  Authentic Stories
                </span>
              </div>

              <p className="font-serif text-[21px] leading-[1.5] text-[#3D3B2F]">
                Browse hundreds of genuine, unedited client reviews and visitor photos on
                our official Google Maps listing.
              </p>

              <p className="mt-3 text-[13.5px] leading-[1.7] text-[#67614D]">
                Visited Hair &amp; Glow Salon &amp; Spa recently? We welcome your honest
                review on Google to help fellow guests in Belagavi discover us.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4C9B3]/70">
              <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-[#3D3B2F]">
                Hair &amp; Glow Salon &amp; Spa
              </p>
              <p className="text-[12px] text-[#67614D]">Belagavi, Karnataka, India</p>
            </div>
          </motion.article>
        </div>

        {/* Official Google Reviews CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[13px] font-medium tracking-[0.07em] whitespace-nowrap transition-all duration-200 shadow-xs"
          >
            <span>Read More Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
