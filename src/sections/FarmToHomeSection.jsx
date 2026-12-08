import Reveal from '../components/Reveal';
import VideoStage from '../components/VideoStage';
import { FARM_TO_HOME_DATA } from '../data/sections';

export default function FarmToHomeSection() {
  return (
    <section id="farm-to-home" className="bg-[#fffdf9] text-violet-ink">
      {/* Editorial chapter intro */}
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amarklor-violet">
            {FARM_TO_HOME_DATA.eyebrow}
          </p>
          <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-medium tracking-tight leading-tight text-violet-ink">
            {FARM_TO_HOME_DATA.headline}
          </h2>
        </Reveal>
      </div>

      {/* Full-bleed stages for Video 2 (Farm & Origin) and Video 3 (Fresh Milk) */}
      {FARM_TO_HOME_DATA.chapters.map((chapter, index) => {
        const alignRight = index % 2 === 1;

        return (
          <div
            key={chapter.id}
            id={chapter.id}
            className="relative flex min-h-[82svh] lg:min-h-[92svh] items-end overflow-hidden"
          >
            <VideoStage
              slot={chapter.videoSlot}
              label={chapter.mediaLabel}
              tone={chapter.tone}
              scrim={alignRight ? 'lightRight' : 'lightLeft'}
              labelTone="dark"
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:py-24 lg:px-12">
              <Reveal
                className={`max-w-lg space-y-4 ${
                  alignRight ? 'ml-auto text-left lg:text-right' : ''
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-molten-core">
                  {chapter.step}
                </p>
                <h3 className="font-editorial text-3xl sm:text-5xl font-medium leading-tight text-violet-ink">
                  {chapter.title}
                </h3>
                <div
                  className={`h-px w-14 bg-amarklor-violet/35 ${
                    alignRight ? 'lg:ml-auto' : ''
                  }`}
                />
                <p className="text-base sm:text-lg leading-relaxed text-violet-ink/85">
                  {chapter.description}
                </p>
              </Reveal>
            </div>
          </div>
        );
      })}
    </section>
  );
}
