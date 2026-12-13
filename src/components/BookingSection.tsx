import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Check, Copy, ExternalLink, MessageCircle, Phone} from 'lucide-react';
import {
  buildWhatsAppUrl,
  MENS_SERVICES,
  PREFERRED_TIME_SLOTS,
  SALON_INFO,
  ServiceAudience,
  WOMENS_SERVICES,
} from '../data/salonData';
import {BotanicalSprig, WaveDivider} from './BotanicalElements';

export interface PrefilledBooking {
  audience: ServiceAudience;
  categoryName: string;
  serviceName: string;
  token: number;
}

interface BookingSectionProps {
  prefill: PrefilledBooking | null;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  categoryName?: string;
  serviceName?: string;
  preferredDate?: string;
  preferredTime?: string;
}

/**
 * Appointment Booking Enquiry section styled on the Pinterest template's iconic
 * Warm Terracotta (#A56140) wavy band ("Let's create something beautiful together.")
 * with clean underline fields, full validation, and encoded WhatsApp enquiry generation.
 */
export const BookingSection: React.FC<BookingSectionProps> = ({prefill}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [audience, setAudience] = useState<ServiceAudience>('women');
  const [categoryName, setCategoryName] = useState(WOMENS_SERVICES[1].name);
  const [serviceName, setServiceName] = useState(WOMENS_SERVICES[1].items[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  const categories = useMemo(
    () => (audience === 'women' ? WOMENS_SERVICES : MENS_SERVICES),
    [audience]
  );

  const activeCategory = useMemo(
    () => categories.find((c) => c.name === categoryName) ?? categories[0],
    [categories, categoryName]
  );

  // Sync when a user picks a service from the Services menu
  useEffect(() => {
    if (!prefill) return;
    setAudience(prefill.audience);
    setCategoryName(prefill.categoryName);
    setServiceName(prefill.serviceName);
    setSubmittedUrl(null);
  }, [prefill]);

  const handleAudienceSwitch = (nextAudience: ServiceAudience) => {
    setAudience(nextAudience);
    const nextList = nextAudience === 'women' ? WOMENS_SERVICES : MENS_SERVICES;
    setCategoryName(nextList[0].name);
    setServiceName(nextList[0].items[0]);
    setSubmittedUrl(null);
  };

  const handleCategoryChange = (nextCategoryName: string) => {
    setCategoryName(nextCategoryName);
    const found = categories.find((c) => c.name === nextCategoryName);
    if (found && found.items.length > 0) {
      setServiceName(found.items[0]);
    }
    setSubmittedUrl(null);
  };

  const isSelectedMonday = useMemo(() => {
    if (!preferredDate) return false;
    const parsed = new Date(`${preferredDate}T12:00:00`);
    return !Number.isNaN(parsed.getTime()) && parsed.getDay() === 1;
  }, [preferredDate]);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!categoryName) {
      nextErrors.categoryName = 'Please select a service category.';
    }
    if (!serviceName) {
      nextErrors.serviceName = 'Please select a specific service.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (isSelectedMonday) {
      nextErrors.preferredDate =
        'Hair & Glow Salon & Spa is closed on Mondays. Please select another day.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const audienceLabel = audience === 'women' ? "Women's Services" : "Men's Services";
    const formattedDate = new Date(`${preferredDate}T12:00:00`).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const lines = [
      'Hello Hair & Glow Salon & Spa, Belagavi,',
      '',
      'I would like to send an appointment enquiry:',
      `• Full Name: ${fullName.trim()}`,
      `• Phone Number: ${phone.trim()}`,
      `• Service Section: ${audienceLabel}`,
      `• Service Category: ${categoryName}`,
      `• Specific Service: ${serviceName}`,
      `• Preferred Date: ${formattedDate}`,
      `• Preferred Time: ${preferredTime}`,
    ];

    if (message.trim()) {
      lines.push(`• Additional Message: ${message.trim()}`);
    }

    lines.push(
      '',
      'Please let me know if this slot is available so we can confirm my appointment. Thank you!'
    );

    const whatsappText = lines.join('\n');
    const url = buildWhatsAppUrl(whatsappText);

    setSubmittedText(whatsappText);
    setSubmittedUrl(url);
    setCopied(false);

    // Open WhatsApp via a clean anchor click (avoids window.open popup blocking)
    if (hiddenLinkRef.current) {
      hiddenLinkRef.current.href = url;
      hiddenLinkRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="relative bg-[#E3D8BE]">
      <WaveDivider fill="#A56140" variant="top-rolling" />

      <div className="bg-[#A56140] text-[#FAF6ED] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Editorial Column matching Verdeo Atelier "Let's create something beautiful together." */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] text-[#F3EBDB]/85 uppercase mb-3">
                <span>Appointment Enquiry</span>
                <BotanicalSprig className="w-3.5 h-3.5" />
              </div>

              <h2 className="font-serif font-normal text-[#FAF6ED] text-[clamp(2.3rem,4.3vw,3.55rem)] leading-[1.08]">
                Your Beauty <span className="italic">Appointment</span> Awaits.
              </h2>

              <p className="mt-5 text-[15px] leading-[1.8] text-[#F3EBDB]/90 max-w-[42ch]">
                Select your preferred service, date, and time to send a pre-filled booking
                enquiry directly to Hair &amp; Glow Salon &amp; Spa on WhatsApp.
              </p>

              {/* Important Confirmation Notice */}
              <div className="mt-7 p-5 rounded-2xl bg-[#8C4E31]/55 border border-[#FAF6ED]/20">
                <p className="text-[13px] leading-[1.7] text-[#FAF6ED]">
                  <strong className="font-semibold">Please Note:</strong> Submitting this
                  form sends an appointment enquiry only. Your slot is confirmed once Hair
                  &amp; Glow Salon &amp; Spa confirms availability with you directly.
                </p>
              </div>

              {/* Direct Call / WhatsApp Links */}
              <div className="mt-7 pt-6 border-t border-[#FAF6ED]/20 space-y-3 text-[14px]">
                <a
                  href={SALON_INFO.telHref}
                  className="flex items-center gap-3 text-[#FAF6ED] hover:text-[#F3EBDB] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 opacity-85" />
                  <span className="tabular-nums">Call {SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SALON_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FAF6ED] hover:text-[#F3EBDB] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 opacity-85" />
                  <span>Direct WhatsApp Chat ({SALON_INFO.phoneDisplay})</span>
                </a>
                <p className="text-[12.5px] text-[#F3EBDB]/80 pt-1">
                  Open Tuesday – Sunday, 10:30 AM – 8:30 PM · Closed Mondays
                </p>
              </div>
            </div>

            {/* Right Underline-Style Luxury Form matching Pinterest Terracotta Section */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
                aria-label="Appointment Enquiry Form"
              >
                {/* Row 1: Full Name & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({...errors, fullName: undefined});
                      }}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] placeholder:text-[#F3EBDB]/50 focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full bg-transparent border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] placeholder:text-[#F3EBDB]/50 focus:outline-none tabular-nums transition-colors"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Women's Services / Men's Services Toggle */}
                <div>
                  <span className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-2.5">
                    Service Section *
                  </span>
                  <div className="inline-flex p-1 rounded-full bg-[#8C4E31]/65 border border-[#FAF6ED]/25">
                    <button
                      type="button"
                      onClick={() => handleAudienceSwitch('women')}
                      className={`px-5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                        audience === 'women'
                          ? 'bg-[#F3EBDB] text-[#3D3B2F]'
                          : 'text-[#FAF6ED] hover:bg-[#FAF6ED]/10'
                      }`}
                    >
                      Women&apos;s Services
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAudienceSwitch('men')}
                      className={`px-5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                        audience === 'men'
                          ? 'bg-[#F3EBDB] text-[#3D3B2F]'
                          : 'text-[#FAF6ED] hover:bg-[#FAF6ED]/10'
                      }`}
                    >
                      Men&apos;s Services
                    </button>
                  </div>
                </div>

                {/* Row 3: Service Category & Specific Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-category"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Service Category *
                    </label>
                    <select
                      id="booking-category"
                      required
                      value={categoryName}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full bg-[#A56140] border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] focus:outline-none transition-colors"
                    >
                      {categories.map((cat) => (
                        <option
                          key={cat.id}
                          value={cat.name}
                          className="bg-[#FAF6ED] text-[#3D3B2F]"
                        >
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    {errors.categoryName && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.categoryName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Specific Service *
                    </label>
                    <select
                      id="booking-service"
                      required
                      value={serviceName}
                      onChange={(e) => {
                        setServiceName(e.target.value);
                        setSubmittedUrl(null);
                      }}
                      className="w-full bg-[#A56140] border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] focus:outline-none transition-colors"
                    >
                      {activeCategory.items.map((item) => (
                        <option
                          key={item}
                          value={item}
                          className="bg-[#FAF6ED] text-[#3D3B2F]"
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.serviceName && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.serviceName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 4: Preferred Date & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate)
                          setErrors({...errors, preferredDate: undefined});
                        setSubmittedUrl(null);
                      }}
                      className="w-full bg-transparent border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] focus:outline-none tabular-nums [color-scheme:dark]"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="booking-time"
                      required
                      value={preferredTime}
                      onChange={(e) => {
                        setPreferredTime(e.target.value);
                        if (errors.preferredTime)
                          setErrors({...errors, preferredTime: undefined});
                        setSubmittedUrl(null);
                      }}
                      className="w-full bg-[#A56140] border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] focus:outline-none tabular-nums"
                    >
                      <option value="" className="bg-[#FAF6ED] text-[#3D3B2F]">
                        Select a preferred time
                      </option>
                      {PREFERRED_TIME_SLOTS.map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                          className="bg-[#FAF6ED] text-[#3D3B2F]"
                        >
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#FFE8D6] font-medium">
                        {errors.preferredTime}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 5: Additional Message */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#F3EBDB]/90 mb-1.5"
                  >
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={2}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    placeholder="Share any preferences, bridal dates, or questions..."
                    className="w-full bg-transparent border-b border-[#FAF6ED]/55 focus:border-[#FAF6ED] py-2.5 text-[15px] text-[#FAF6ED] placeholder:text-[#F3EBDB]/50 focus:outline-none resize-none transition-colors"
                  />
                </div>

                {/* Submit Button matching Pinterest cream pill CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#F3EBDB] hover:bg-[#FAF6ED] text-[#3D3B2F] text-[13px] font-medium tracking-[0.07em] uppercase whitespace-nowrap transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    <span>Send WhatsApp Enquiry</span>
                    <BotanicalSprig className="w-4 h-4 text-[#646A4A]" />
                  </button>

                  <span className="text-[12.5px] text-[#F3EBDB]/85">
                    Enquiry only — confirmed by Hair &amp; Glow Salon &amp; Spa
                  </span>
                </div>

                {/* Hidden anchor for clean non-popup WhatsApp launch */}
                <a
                  ref={hiddenLinkRef}
                  href={SALON_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-only"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  Open WhatsApp
                </a>

                {/* Post-submission Confirmation Panel (ensures reliable delivery in all browsers/iframes) */}
                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-4 p-5 rounded-2xl bg-[#FAF6ED] text-[#3D3B2F] border border-[#E3D8BE]"
                  >
                    <p className="font-serif text-[22px] text-[#3D3B2F]">
                      Your WhatsApp Enquiry Is Ready
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#67614D]">
                      If WhatsApp did not open automatically, tap the button below to send
                      your enquiry to Hair &amp; Glow Salon &amp; Spa ({SALON_INFO.phoneDisplay}
                      ). Remember, your appointment is confirmed only once the salon replies
                      to confirm your time slot.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#646A4A] hover:bg-[#4E5439] text-[#FAF6ED] text-[12.5px] font-medium tracking-[0.05em] whitespace-nowrap transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open WhatsApp Enquiry</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#C6BBA4] hover:border-[#646A4A] text-[#3D3B2F] text-[12.5px] font-medium whitespace-nowrap transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#646A4A]" />
                            <span>Copied Message</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
