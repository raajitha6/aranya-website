import { useState } from 'react';
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { CONTACT_PLACEHOLDER } from '../data/brand';
import { CONTACT_DATA } from '../data/sections';

export default function ContactOrderingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-gold text-violet-ink py-28 sm:py-36 border-t border-amarklor-violet/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left contact details (placeholders) */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amarklor-violet">
                {CONTACT_DATA.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-violet-ink">
                {CONTACT_DATA.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-violet-ink/75">
                {CONTACT_DATA.intro}
              </p>
            </div>

            <dl className="space-y-4 border-t border-amarklor-violet/15 pt-6 text-sm text-violet-ink/85">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-molten-core shrink-0" />
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>{CONTACT_PLACEHOLDER.email}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-molten-core shrink-0" />
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd>{CONTACT_PLACEHOLDER.phone}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-molten-core shrink-0" />
                <div>
                  <dt className="sr-only">Region</dt>
                  <dd>{CONTACT_PLACEHOLDER.region}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-molten-core shrink-0" />
                <div>
                  <dt className="sr-only">Hours</dt>
                  <dd>{CONTACT_PLACEHOLDER.hours}</dd>
                </div>
              </div>
            </dl>
          </Reveal>

          {/* Right inquiry form (static preview) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-amarklor-violet/15 bg-[#fffdf9] p-8 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-molten-core" />
                  <h3 className="font-editorial text-2xl text-violet-ink">
                    Preview Inquiry Recorded
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-violet-ink/75">
                    This is a static frontend preview. Connect your preferred form
                    endpoint or ordering channel when ready for launch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-block border border-amarklor-violet/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-violet-ink hover:border-molten-core hover:text-molten-core transition-colors"
                  >
                    Send another preview
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-violet-ink/75"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="mt-2 w-full border-b border-amarklor-violet/25 bg-transparent py-2.5 text-sm text-violet-ink placeholder:text-violet-ink/40 focus:border-molten-core focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-violet-ink/75"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-amarklor-violet/25 bg-transparent py-2.5 text-sm text-violet-ink placeholder:text-violet-ink/40 focus:border-molten-core focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-violet-ink/75"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-type"
                      defaultValue={CONTACT_DATA.inquiryOptions[0]}
                      className="mt-2 w-full border-b border-amarklor-violet/25 bg-transparent py-2.5 text-sm text-violet-ink focus:border-molten-core focus:outline-none"
                    >
                      {CONTACT_DATA.inquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-violet-ink/75"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Share your delivery area or inquiry details..."
                      className="mt-2 w-full border-b border-amarklor-violet/25 bg-transparent py-2.5 text-sm text-violet-ink placeholder:text-violet-ink/40 focus:border-molten-core focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-molten-core px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#e64e00] focus:outline-none focus-visible:ring-2 focus-visible:ring-amarklor-violet"
                    >
                      Submit Inquiry (Preview)
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
