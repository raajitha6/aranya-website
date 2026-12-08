import Reveal from '../components/Reveal';
import VisualPlaceholder from '../components/VisualPlaceholder';
import { STORY_DATA } from '../data/sections';

export default function BrandStorySection() {
  return (
    <section
      id="story"
      className="bg-gradient-to-b from-sky-blue/35 via-[#fffdf9] to-gold/45 text-violet-ink py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-16">
        {/* Pull quote */}
        <Reveal className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amarklor-violet">
            {STORY_DATA.eyebrow}
          </p>
          <blockquote className="mt-6 font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal italic leading-snug text-violet-ink">
            {STORY_DATA.quote}
          </blockquote>
        </Reveal>

        {/* Two-column editorial narrative */}
        <Reveal delay={0.08}>
          <div className="grid gap-8 sm:grid-cols-2 border-t border-amarklor-violet/15 pt-10 max-w-4xl">
            {STORY_DATA.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-violet-ink/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {/* Wide cinematic still placeholder */}
        <Reveal delay={0.12} scale={0.985}>
          <VisualPlaceholder
            label={STORY_DATA.mediaLabel}
            tone="warm"
            aspect="aspect-[16/9] lg:aspect-[21/9]"
          />
        </Reveal>
      </div>
    </section>
  );
}
