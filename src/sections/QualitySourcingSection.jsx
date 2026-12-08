import Reveal from '../components/Reveal';
import VisualPlaceholder from '../components/VisualPlaceholder';
import { QUALITY_DATA } from '../data/sections';

export default function QualitySourcingSection() {
  return (
    <section
      id="quality"
      className="bg-[#fffdf9] text-violet-ink py-28 sm:py-36 border-b border-amarklor-violet/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky editorial column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amarklor-violet">
                  {QUALITY_DATA.eyebrow}
                </p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-violet-ink">
                  {QUALITY_DATA.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-violet-ink/75">
                  {QUALITY_DATA.intro}
                </p>
              </Reveal>

              <Reveal delay={0.08} scale={0.98}>
                <VisualPlaceholder
                  label={QUALITY_DATA.mediaLabel}
                  tone="light"
                  aspect="aspect-[4/3]"
                />
              </Reveal>
            </div>
          </div>

          {/* Right numbered editorial pillars (no SaaS cards) */}
          <div className="lg:col-span-7 divide-y divide-amarklor-violet/15 border-y border-amarklor-violet/15">
            {QUALITY_DATA.pillars.map((pillar) => (
              <Reveal key={pillar.number} className="py-8 sm:py-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-editorial text-xl font-medium text-molten-core shrink-0">
                    {pillar.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl font-medium text-violet-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-base leading-relaxed text-violet-ink/75">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
