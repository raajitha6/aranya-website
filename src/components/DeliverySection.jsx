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
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1.01,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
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
              scrub: 0.35,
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
      className="relative overflow-hidden bg-[#fffaf0] text-[#19042c]"
    >
      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:col-span-6 lg:min-h-[520px]">
          <img
            ref={photoRef}
            src="/home/delivery.webp"
            srcSet="/home/delivery-small.webp 768w, /home/delivery.webp 1280w"
            sizes="(max-width: 1023px) 100vw, 50vw"
            width={1280}
            height={853}
            loading="lazy"
            decoding="async"
            alt="Charminar in Hyderabad at dusk"
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-[-1px] hidden w-28 lg:block"
            style={{
              background: 'linear-gradient(to left, #fffaf0 12%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-16 lg:hidden"
            style={{
              background: 'linear-gradient(to top, #fffaf0 14%, transparent 100%)',
            }}
          />
        </div>

        <div
          ref={copyRef}
          className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:px-14 lg:py-20 xl:pr-24"
        >
          <p
            data-delivery-reveal
            className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#b33d00]"
          >
            IN HYDERABAD
          </p>

          <h2
            id="delivery-title"
            data-delivery-reveal
            className="font-display text-[clamp(2.25rem,4.1vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#19042c]"
          >
            Freshness,{' '}
            <em className="block not-italic text-[#b33d00]">Closer to Home.</em>
          </h2>

          <p
            data-delivery-reveal
            className="mt-4 max-w-md text-base leading-relaxed text-[#4b3a5a] sm:text-lg"
          >
            Discover the Aranya experience across Hyderabad.
          </p>

          {DELIVERY_CONFIG.confirmed ? <form
            data-delivery-reveal
            onSubmit={handleSubmit}
            noValidate
            className="mt-7 max-w-lg rounded-2xl border border-[#540d91]/14 bg-white/90 p-5 shadow-[0_12px_34px_rgba(25,4,44,0.06)]"
          >
            <label
              htmlFor="hyderabad-pincode"
              className="flex items-center gap-2 text-sm font-bold text-[#19042c]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#ff5700]" aria-hidden="true" />
              <span>Check Delivery Availability</span>
            </label>

            <div className="mt-3 flex items-center gap-2 rounded-full border border-[#540d91]/25 bg-[#fffdf9] p-1.5 focus-within:border-[#ff5700]">
              <input
                id="hyderabad-pincode"
                name="postal-code"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                placeholder="Enter your 6-digit pincode (e.g. 500032)"
                value={pincode}
                aria-invalid={status === 'invalid'}
                aria-describedby="delivery-status-note"
                onChange={(e) => {
                  setPincode(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                className="min-h-[44px] w-full min-w-0 bg-transparent px-4 text-sm text-[#19042c] placeholder:text-[#4b3a5a]/65 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Check delivery availability"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ff5700] text-[#19042c] transition-colors hover:bg-[#ff8c4a]"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p
              id="delivery-status-note"
              role="status"
              className={`mt-2.5 text-sm leading-snug ${
                status === 'invalid' ? 'font-semibold text-[#a12720]' : 'text-[#4b3a5a]'
              }`}
            >
              {statusText[status]}
            </p>

            {whatsappCheckHref && (
              <a
                href={whatsappCheckHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[#b33d00] underline decoration-[#b33d00]/40 underline-offset-4 hover:text-[#ff5700]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask about this pincode on WhatsApp</span>
              </a>
            )}
          </form> : whatsappCheckHref ? (
            <a
              href={whatsappCheckHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-bold text-[#b33d00] underline underline-offset-4"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask about delivery on WhatsApp
            </a>
          ) : <p className="mt-6 text-sm text-[#4b3a5a]">Online delivery checks are currently unavailable.</p>}
        </div>
      </div>

    </section>
  );
}
