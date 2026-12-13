import React, {useEffect, useMemo, useState} from 'react';
import {
  ChevronDown,
  Droplets,
  Flower2,
  MessageCircle,
  Scissors,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildServiceEnquiryMessage,
  buildWhatsAppUrl,
  MENS_SERVICES,
  ServiceAudience,
  ServiceCategory,
  WOMENS_SERVICES,
} from '../data/salonData';
import {BotanicalSprig, WaveDivider} from './BotanicalElements';

interface ServicesSectionProps {
  activeAudience: ServiceAudience;
  onAudienceChange: (audience: ServiceAudience) => void;
  highlightedCategoryId?: string | null;
  onSelectForBooking: (audience: ServiceAudience, categoryName: string, serviceName: string) => void;
}

const OVERVIEW_PILLARS = [
  {
    icon: Scissors,
    title: 'Hair Styling & Treatments',
    text: 'Precision cuts, dimensional balayage, hair spas, Olaplex, Keratin, Botox and Nano Plastia.',
  },
  {
    icon: Droplets,
    title: 'Hydra Facial & Skincare',
    text: 'Signature Hydra Facials, Korean Facials, O3+ treatments, targeted facials and cleanups.',
  },
  {
    icon: Flower2,
    title: 'Spa & Body Wellness',
    text: '20-minute aromatic oil head massages, relaxing oil massages, body therapy, manicures and pedicures.',
  },
  {
    icon: Sparkles,
    title: 'Bridal, Waxing & Nails',
    text: 'Bridal luxury packages, HD and Airbrush makeup, Rica and O3+ waxing, and bespoke nail art.',
  },
];

/**
 * Text-based premium Services Menu.
 * Strictly zero photographs or images inside service cards.
 */
export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeAudience,
  onAudienceChange,
  highlightedCategoryId,
  onSelectForBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'w-haircut': true,
    'w-hair-colour': true,
    'w-hydra-facial': true,
    'w-permanent-hair-treatment': true,
    'm-hair': true,
    'm-hydra-facial': true,
    'm-groom-package': true,
  });

  const categories = activeAudience === 'women' ? WOMENS_SERVICES : MENS_SERVICES;
  const audienceLabel = activeAudience === 'women' ? "Women's Services" : "Men's Services";

  useEffect(() => {
    if (highlightedCategoryId) {
      setExpandedIds((prev) => ({...prev, [highlightedCategoryId]: true}));
      setSearchQuery('');
    }
  }, [highlightedCategoryId]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories
      .map((cat) => {
        const categoryMatches = cat.name.toLowerCase().includes(q);
        const matchingItems = cat.items.filter((item) => item.toLowerCase().includes(q));
        if (categoryMatches) return cat;
        if (matchingItems.length > 0) return {...cat, items: matchingItems};
        return null;
      })
      .filter((c): c is ServiceCategory => c !== null);
  }, [categories, searchQuery]);

  const allExpanded =
    filteredCategories.length > 0 &&
    filteredCategories.every((cat) => Boolean(expandedIds[cat.id]));

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const toggleExpandAll = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {...expandedIds};
    filteredCategories.forEach((cat) => {
      updated[cat.id] = nextState;
    });
    setExpandedIds(updated);
  };

  const totalTreatments = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <section id="services" className="relative bg-[#F3EBDB]">
      {/* Signature Pinterest Botanical Olive Green Wavy Band: "WHAT WE DO — Our Services" */}
      <WaveDivider fill="#646A4A" variant="top-gentle" />

      <div className="bg-[#646A4A] text-[#FAF6ED] py-14 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] text-[#E6DFCF] uppercase mb-3">
              <span>What We Offer</span>
              <BotanicalSprig className="w-3.5 h-3.5" />
            </div>
            <h2 className="font-serif font-normal text-[#FAF6ED] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.1]">
              Our <span className="italic">Services</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#EAE4D6]">
              Explore our complete Women&apos;s and Men&apos;s treatment menus. Select any
              category below to browse individual treatments and enquire directly via
              WhatsApp.
            </p>
          </div>

          {/* 4-column Olive Summary Pillars matching Pinterest Verdeo Atelier "Our Services" band */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#F3EBDB]/20 border-t border-[#F3EBDB]/20 pt-10">
            {OVERVIEW_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="px-0 sm:px-5 lg:px-6 py-5 sm:py-4 text-center flex flex-col items-center"
                >
                  <div className="w-11 h-11 rounded-full border border-[#F3EBDB]/35 flex items-center justify-center text-[#FAF6ED] mb-4">
                    <Icon className="w-5 h-5 stroke-[1.35]" />
                  </div>
                  <h3 className="font-sans text-[12px] font-medium tracking-[0.16em] uppercase text-[#FAF6ED]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#E6DFCF] max-w-[26ch]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <WaveDivider fill="#646A4A" variant="bottom-gentle" />

      {/* Clean Text-Based Interactive Service Catalogue on Parchment Canvas */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-16 sm:pb-24">
        {/* Controls Header: Women's / Men's Tabs + Search + Expand All */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D4C9B3]">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#646A4A] mb-3">
              Complete Treatment Catalogue
            </p>

            {/* Interactive Segmented Control for Women's Services / Men's Services */}
            <div
              className="inline-flex items-center p-1 rounded-full bg-[#E3D8BE] border border-[#D4C9B3]"
              role="tablist"
              aria-label="Service Sections"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeAudience === 'women'}
                onClick={() => onAudienceChange('women')}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-all duration-200 ${
                  activeAudience === 'women'
                    ? 'bg-[#646A4A] text-[#FAF6ED] shadow-xs'
                    : 'text-[#3D3B2F] hover:text-[#646A4A]'
                }`}
              >
                Women&apos;s Services
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeAudience === 'men'}
                onClick={() => onAudienceChange('men')}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-all duration-200 ${
                  activeAudience === 'men'
                    ? 'bg-[#646A4A] text-[#FAF6ED] shadow-xs'
                    : 'text-[#3D3B2F] hover:text-[#646A4A]'
                }`}
              >
                Men&apos;s Services
              </button>
            </div>

            <p className="mt-3 text-[13px] text-[#67614D] tabular-nums">
              {categories.length} categories · {totalTreatments} treatments · Contact us for pricing.
            </p>
          </div>

          {/* Search & Expand/Collapse */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#67614D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeAudience === 'women' ? "women's" : "men's"} treatments...`}
                aria-label="Filter treatments by name"
                className="w-full sm:w-64 pl-10 pr-9 py-2.5 rounded-full bg-[#FAF6ED] border border-[#D4C9B3] text-[13.5px] text-[#3D3B2F] placeholder:text-[#8A826E] focus:border-[#646A4A] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear treatment search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#67614D] hover:text-[#3D3B2F]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="px-4 py-2.5 rounded-full border border-[#C6BBA4] hover:border-[#646A4A] text-[12.5px] font-medium tracking-[0.05em] text-[#3D3B2F] hover:text-[#646A4A] whitespace-nowrap transition-colors"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Service Category Text Cards Grid */}
        {filteredCategories.length === 0 ? (
          <div className="py-14 text-center border-b border-[#D4C9B3]">
            <p className="font-serif text-2xl text-[#3D3B2F]">
              No matching treatments in {audienceLabel}
            </p>
            <p className="mt-2 text-sm text-[#67614D]">
              Try another keyword or switch between Women&apos;s Services and Men&apos;s Services.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#646A4A] text-[#FAF6ED] text-xs font-medium tracking-[0.06em]"
            >
              Show All Treatments
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            {filteredCategories.map((category, index) => {
              const isExpanded = searchQuery.trim().length > 0 || Boolean(expandedIds[category.id]);
              const isHighlighted = highlightedCategoryId === category.id;
              const categoryWhatsAppUrl = buildWhatsAppUrl(
                buildServiceEnquiryMessage(audienceLabel, category.name)
              );

              return (
                <article
                  key={category.id}
                  id={`service-cat-${category.id}`}
                  className={`rounded-2xl bg-[#FAF6ED] border transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[#646A4A] shadow-[0_8px_28px_-12px_rgba(100,106,74,0.28)]'
                      : 'border-[#D4C9B3]/90 hover:border-[#B9AE96]'
                  }`}
                >
                  {/* Expandable Category Header */}
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isExpanded}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif italic text-[15px] text-[#A56140] tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-serif text-[23px] sm:text-[25px] leading-[1.2] text-[#3D3B2F] group-hover:text-[#646A4A] transition-colors">
                          {category.name}
                        </h3>
                      </div>
                      <p className="mt-1 pl-7 text-[12px] tracking-[0.04em] text-[#67614D] tabular-nums">
                        {category.items.length}{' '}
                        {category.items.length === 1 ? 'treatment' : 'treatments'} · Contact us for pricing
                      </p>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border border-[#D4C9B3] flex items-center justify-center text-[#646A4A] shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 bg-[#F3EBDB]' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Expanded Treatment List */}
                  {isExpanded && (
                    <div className="px-6 pb-6 border-t border-[#E6DEC9]">
                      <ul className="divide-y divide-[#E6DEC9]/80">
                        {category.items.map((item) => {
                          const waHref = buildWhatsAppUrl(
                            buildServiceEnquiryMessage(audienceLabel, category.name, item)
                          );
                          return (
                            <li
                              key={item}
                              className="py-3 flex items-center justify-between gap-3 group/item"
                            >
                              <span className="text-[14.5px] text-[#3D3B2F] leading-snug">
                                {item}
                              </span>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSelectForBooking(activeAudience, category.name, item)
                                  }
                                  className="hidden sm:inline-flex items-center px-2.5 py-1 text-[11.5px] font-medium tracking-[0.04em] text-[#67614D] hover:text-[#3D3B2F] transition-colors whitespace-nowrap"
                                >
                                  Form
                                </button>
                                <a
                                  href={waHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#646A4A]/45 text-[#4E5439] hover:bg-[#646A4A] hover:text-[#FAF6ED] text-[11.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors duration-200"
                                >
                                  <span>Book This Service</span>
                                </a>
                              </div>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Category Footer */}
                      <div className="mt-4 pt-4 border-t border-[#D4C9B3]/70 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[12px] italic text-[#67614D]">
                          Contact us for pricing.
                        </span>
                        <a
                          href={categoryWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-[#646A4A] hover:text-[#3D3B2F] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Enquire About {category.name}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
