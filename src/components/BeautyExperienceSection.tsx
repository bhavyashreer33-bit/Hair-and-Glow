import React from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Feather, Flower2, Sparkles, Sun} from 'lucide-react';
import {BEAUTY_EXPERIENCES, ServiceAudience} from '../data/salonData';
import {BotanicalSprig, WaveDivider} from './BotanicalElements';

interface BeautyExperienceSectionProps {
  onNavigateToService: (audience: ServiceAudience, categoryId?: string) => void;
}

const PILLAR_ICONS = [Feather, Sun, Flower2, Sparkles];

/**
 * Strictly text-only editorial Beauty Experience section on the Pinterest template's
 * signature warm sand (#E3D8BE) wavy band. Zero photographs or image backgrounds.
 */
export const BeautyExperienceSection: React.FC<BeautyExperienceSectionProps> = ({
  onNavigateToService,
}) => {
  const handlePillarClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetSection: string,
    audience?: ServiceAudience,
    categoryId?: string
  ) => {
    if (targetSection === 'services' && audience) {
      e.preventDefault();
      onNavigateToService(audience, categoryId);
    }
  };

  return (
    <section id="experience" className="relative bg-[#F3EBDB]">
      <WaveDivider fill="#E3D8BE" variant="top-rolling" />

      <div className="bg-[#E3D8BE] py-16 sm:py-20 lg:py-24 relative">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          {/* Top Editorial Intro matching Pinterest's "HOW WE WORK — A thoughtful process." */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] text-[#646A4A] uppercase mb-3">
                <span>The Beauty Experience</span>
                <BotanicalSprig className="w-3.5 h-3.5" />
              </div>
              <h2 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.12]">
                Thoughtful care,{' '}
                <span className="italic text-[#646A4A]">crafted for every visit.</span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[15px] leading-[1.75] text-[#67614D] max-w-[44ch]">
                Every session at Hair &amp; Glow Salon &amp; Spa is unhurried, attentive,
                and thoughtfully tailored—from luminous hair artistry to restorative
                skincare and quiet spa rituals.
              </p>
            </div>
          </div>

          {/* 4 Editorial Text Pillars connected by subtle hairline rule on desktop */}
          <div className="relative">
            <div
              className="hidden lg:block absolute top-8 left-12 right-12 h-px bg-[#C7BCA3]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
              {BEAUTY_EXPERIENCES.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.article
                    key={pillar.number}
                    initial={{opacity: 0, y: 16}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, margin: '-40px'}}
                    transition={{duration: 0.45, delay: idx * 0.06}}
                    className="relative flex flex-col justify-between pt-1"
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative z-10 w-14 h-14 rounded-full bg-[#F3EBDB] border border-[#C7BCA3] flex items-center justify-center text-[#646A4A] shrink-0">
                          <Icon className="w-5 h-5 stroke-[1.4]" />
                        </div>
                        <span className="font-serif text-[22px] text-[#646A4A]/85 tabular-nums">
                          {pillar.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-[25px] leading-[1.2] text-[#3D3B2F]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3.5 text-[14px] leading-[1.75] text-[#67614D]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#CFC4AB]">
                      <a
                        href={`#${pillar.targetSection}`}
                        onClick={(e) =>
                          handlePillarClick(
                            e,
                            pillar.targetSection,
                            pillar.targetAudience,
                            pillar.targetCategoryId
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.09em] text-[#3D3B2F] hover:text-[#646A4A] transition-colors group"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#646A4A] transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <WaveDivider fill="#E3D8BE" variant="bottom-rolling" />
    </section>
  );
};
