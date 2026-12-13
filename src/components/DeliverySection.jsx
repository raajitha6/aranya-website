import { useRef, useState } from 'react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { enquiryUrl } from '../config/site';
import { DELIVERY_CONFIG } from '../data/homepageData';

export default function DeliverySection() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const copyRef = useRef(null);

  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState('idle');

  useGSAP(
    () => {
      const root = sectionRef.current;
      const photo = photoRef.current;
      const copy = copyRef.current;
      if (!root || !photo || !copy) return;

      const mm = gsap.matchMedia(root);

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          photo,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          copy,
          { yPercent: 10 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          copy.querySelectorAll('[data-delivery-reveal]'),
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: copy,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = pincode.trim();

    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setStatus('invalid');
      return;
    }

    if (!DELIVERY_CONFIG.confirmed) {
      setStatus('pending');
      return;
    }

    setStatus(DELIVERY_CONFIG.pincodes.includes(cleaned) ? 'available' : 'unlisted');
  };

  const trimmedPincode = pincode.trim();
  const whatsappCheckHref = enquiryUrl(
    /^[1-9][0-9]{5}$/.test(trimmedPincode)
      ? `delivery availability for pincode ${trimmedPincode}`
      : 'Hyderabad delivery availability'
  );

  const statusText = {
    idle: 'Enter a six-digit Hyderabad pincode to check delivery availability.',
    invalid: 'Please enter a valid six-digit Indian pincode (for example, 500032).',
    pending:
      'Delivery area schedules are confirmed directly via our Hyderabad team. Use WhatsApp enquiry to verify your pincode.',
    available: `Delivery enquiries are open for ${trimmedPincode} in Hyderabad.`,
    unlisted: `${trimmedPincode} is not listed yet — reach out on WhatsApp to confirm upcoming routes.`,
  };

  return (
    <section
      id="delivery"
      ref={sectionRef}
      aria-labelledby="delivery-title"
      className="relative overflow-hidden bg-[#fffbf4] px-4 py-8 text-[#fff1d6] sm:px-8 sm:py-12 lg:px-14"
    >
      <div
        className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center overflow-hidden rounded-[28px] border border-[#540d91]/30 shadow-[0_24px_60px_rgba(25,4,44,0.18)] lg:grid-cols-12"
        style={{
          background:
            'linear-gradient(105deg, #19042c 0%, #2a0749 48%, #410970 100%)',
        }}
      >
        {/* Left: Charminar dusk image blending smoothly into deep violet */}
        <div className="relative h-[220px] overflow-hidden sm:h-[260px] lg:col-span-3 lg:h-full lg:min-h-[240px]">
          <img
            ref={photoRef}
            src="/home/delivery.webp"
            srcSet="/home/delivery-small.webp 768w, /home/delivery.webp 1280w"
            sizes="(max-width: 1023px) 100vw, 25vw"
            width={1280}
            height={853}
            loading="lazy"
            decoding="async"
            alt="Charminar in Hyderabad at dusk"
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-[-1px] hidden w-24 lg:block"
            style={{
              background: 'linear-gradient(to left, #1d0533 10%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-16 lg:hidden"
            style={{
              background: 'linear-gradient(to top, #1d0533 14%, transparent 100%)',
            }}
          />
        </div>

        {/* Center: Editorial Copy */}
        <div
          ref={copyRef}
          className="flex flex-col justify-center px-6 pt-6 pb-4 sm:px-10 lg:col-span-5 lg:py-10 lg:pl-4 lg:pr-6"
        >
          <p
            data-delivery-reveal
            className="mb-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff8c4a]"
          >
            HYDERABAD DELIVERY
          </p>

          <h2
            id="delivery-title"
            data-delivery-reveal
            className="font-display text-[clamp(1.75rem,2.9vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#fffaf0]"
          >
            Freshness at Your Doorstep.
          </h2>

          <p
            data-delivery-reveal
            className="mt-2.5 max-w-md text-sm leading-relaxed text-[#fff1d6]/80 sm:text-base"
          >
            Now serving across Hyderabad — check your area or connect with our team directly.
          </p>
        </div>

        {/* Right: Pill Pincode / Area Check + Molten Orange CTA */}
        <div
          data-delivery-reveal
          className="flex flex-col justify-center px-6 pb-8 pt-2 sm:px-10 lg:col-span-4 lg:py-10 lg:pl-2 lg:pr-10"
        >
          {DELIVERY_CONFIG.confirmed ? (
            <form onSubmit={handleSubmit} noValidate className="w-full">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="flex min-h-[48px] flex-1 items-center gap-2.5 rounded-full border border-[#fff1d6]/25 bg-[#120220]/65 px-4 focus-within:border-[#ff5700]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#ff8c4a]" aria-hidden="true" />
                  <input
                    id="hyderabad-pincode"
                    name="postal-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    placeholder="Enter pincode (e.g. 500032)"
                    value={pincode}
                    aria-label="Enter Hyderabad pincode"
                    aria-invalid={status === 'invalid'}
                    aria-describedby="delivery-status-note"
                    onChange={(e) => {
                      setPincode(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    className="min-h-[44px] w-full min-w-0 bg-transparent text-sm text-[#fffaf0] placeholder:text-[#fff1d6]/55 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,87,0,0.3)] transition-colors hover:bg-[#e04c00]"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <p
                id="delivery-status-note"
                role="status"
                className={`mt-2.5 text-xs leading-snug ${
                  status === 'invalid' ? 'font-semibold text-[#ff9f99]' : 'text-[#fff1d6]/75'
                }`}
              >
                {statusText[status]}
              </p>

              {whatsappCheckHref && (
                <a
                  href={whatsappCheckHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#ff8c4a] underline decoration-[#ff8c4a]/40 underline-offset-4 hover:text-[#fffaf0]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask about this pincode on WhatsApp</span>
                </a>
              )}
            </form>
          ) : whatsappCheckHref ? (
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <div className="flex min-h-[48px] flex-1 items-center gap-2.5 rounded-full border border-[#fff1d6]/25 bg-[#120220]/65 px-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#ff8c4a]" aria-hidden="true" />
                <input
                  id="hyderabad-pincode"
                  name="postal-code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter pincode (e.g. 500032)"
                  value={pincode}
                  aria-label="Enter Hyderabad pincode"
                  onChange={(e) => setPincode(e.target.value)}
                  className="min-h-[44px] w-full min-w-0 bg-transparent text-sm text-[#fffaf0] placeholder:text-[#fff1d6]/55 focus:outline-none"
                />
              </div>
              <a
                href={whatsappCheckHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,87,0,0.3)] transition-colors hover:bg-[#e04c00]"
              >
                <span>Check Availability</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <p className="text-sm text-[#fff1d6]/75">Online delivery checks are currently unavailable.</p>
          )}
        </div>
      </div>
    </section>
  );
}
