import Reveal from '../components/Reveal';
import { PHILOSOPHY_DATA } from '../data/sections';

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-gold text-violet-ink py-28 sm:py-36 lg:py-44 border-b border-amarklor-violet/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amarklor-violet">
                {PHILOSOPHY_DATA.eyebrow}
              </p>
              <div className="mt-4 h-px w-16 bg-molten-core" />
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <Reveal>
              <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.12] text-violet-ink">
                {PHILOSOPHY_DATA.headline}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-8 sm:grid-cols-2 border-t border-amarklor-violet/15 pt-8">
                {PHILOSOPHY_DATA.paragraphs.map((text, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-violet-ink/80"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
