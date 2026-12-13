import React from 'react';
import {Clock, ExternalLink, Instagram, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {OPENING_HOURS, SALON_INFO} from '../data/salonData';
import {BotanicalSprig, WaveDivider} from './BotanicalElements';

export const ContactSection: React.FC = () => {
  const todayName = new Intl.DateTimeFormat('en-US', {weekday: 'long'}).format(new Date());

  return (
    <section id="contact" className="relative bg-[#F3EBDB]">
      <WaveDivider fill="#E3D8BE" variant="top-gentle" />

      <div className="bg-[#E3D8BE] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] text-[#646A4A] uppercase mb-2.5">
              <span>Visit Us</span>
              <BotanicalSprig className="w-3.5 h-3.5" />
            </div>
            <h2 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.12]">
              Contact &amp; <span className="italic text-[#646A4A]">Location</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.75] text-[#67614D]">
              We look forward to welcoming you to Hair &amp; Glow Salon &amp; Spa in
              Belagavi. Reach us by phone, WhatsApp, or Instagram, or open Google Maps for
              direct navigation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Direct Details + Opening Hours */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {/* Contact Information Card */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF6ED] border border-[#D4C9B3]">
                <h3 className="font-serif text-[26px] text-[#3D3B2F]">
                  {SALON_INFO.name}
                </h3>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-[14px] text-[#67614D] hover:text-[#646A4A] transition-colors group"
                >
                  <MapPin className="w-4 h-4 text-[#A56140] shrink-0" />
                  <span className="underline underline-offset-4 decoration-[#C6BBA4] group-hover:decoration-[#646A4A]">
                    {SALON_INFO.location}
                  </span>
                </a>

                <div className="mt-6 pt-5 border-t border-[#E6DEC9] space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] tracking-[0.1em] uppercase text-[#67614D]">
                      Phone
                    </span>
                    <a
                      href={SALON_INFO.telHref}
                      className="text-[15px] font-medium text-[#3D3B2F] hover:text-[#646A4A] tabular-nums transition-colors"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] tracking-[0.1em] uppercase text-[#67614D]">
                      Instagram
                    </span>
                    <a
                      href={SALON_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14.5px] font-medium text-[#3D3B2F] hover:text-[#646A4A] transition-colors"
                    >
                      {SALON_INFO.instagramHandle}
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] tracking-[0.1em] uppercase text-[#67614D]">
                      Google Maps
                    </span>
                    <a
                      href={SALON_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#646A4A] hover:text-[#3D3B2F] underline underline-offset-4 transition-colors"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="mt-6 pt-5 border-t border-[#E6DEC9] grid grid-cols-2 gap-2.5">
                  <a
                    href={SALON_INFO.telHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={SALON_INFO.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#646A4A]/50 hover:bg-[#646A4A] text-[#3D3B2F] hover:text-[#FAF6ED] text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#C6BBA4] hover:border-[#646A4A] text-[#3D3B2F] hover:text-[#646A4A] text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>

                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#C6BBA4] hover:border-[#646A4A] text-[#3D3B2F] hover:text-[#646A4A] text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              {/* Opening Hours Schedule */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF6ED] border border-[#D4C9B3]">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E6DEC9]">
                  <h3 className="font-serif text-[24px] text-[#3D3B2F]">Opening Hours</h3>
                  <Clock className="w-4 h-4 text-[#646A4A]" aria-hidden="true" />
                </div>

                <dl className="mt-3 divide-y divide-[#E6DEC9]/80">
                  {OPENING_HOURS.map((row) => {
                    const isToday = row.day === todayName;
                    return (
                      <div
                        key={row.day}
                        className="py-2.5 flex items-center justify-between gap-4 text-[13.5px]"
                      >
                        <dt
                          className={`${
                            isToday ? 'font-semibold text-[#3D3B2F]' : 'text-[#67614D]'
                          }`}
                        >
                          {row.day}
                          {isToday && (
                            <span className="ml-2 text-[11px] font-normal italic text-[#646A4A]">
                              (Today)
                            </span>
                          )}
                        </dt>
                        <dd
                          className={`tabular-nums ${
                            row.isClosed
                              ? 'font-medium text-[#A56140]'
                              : isToday
                              ? 'font-semibold text-[#3D3B2F]'
                              : 'text-[#3D3B2F]'
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            {/* Right Column: Embedded Google Map + Official Directions Bar */}
            <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden bg-[#FAF6ED] border border-[#D4C9B3]">
              <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] bg-[#DDD3BD]">
                <iframe
                  title="Hair & Glow Salon & Spa Belagavi Google Maps Location"
                  src={SALON_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] lg:min-h-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="px-6 py-4 bg-[#FAF6ED] border-t border-[#D4C9B3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[13.5px] font-medium text-[#3D3B2F]">
                    Hair &amp; Glow Salon &amp; Spa · Belagavi
                  </p>
                  <p className="text-[12px] text-[#67614D]">
                    Open our official Google Maps pin for exact turn-by-turn directions.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C6BBA4] hover:border-[#646A4A] text-[#3D3B2F] hover:text-[#646A4A] text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[12.5px] font-medium tracking-[0.05em] whitespace-nowrap transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
