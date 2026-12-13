import { useCallback, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACTORY_BEATS } from '../data/homepageData';
import { VIDEO_MANIFEST } from '../data/videoManifest';
import { useStoryPlayback } from '../hooks/useStoryPlayback';
import StoryVideo from './StoryVideo';

const pinQuery =
  '(min-width: 960px) and (min-height: 580px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export default function FactoryTourSection() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const lastBeatRef = useRef(-1);
  const [index, setIndex] = useState(0);
  const { active, canPlay, automatic, manual, blocked } = useStoryPlayback();
  const playing = active === 'factoryProcessing' && canPlay && !blocked;
  const timedCaptions = automatic || (manual && active === 'factoryProcessing');

  const selectBeat = useCallback((beatIdx) => {
    setIndex(beatIdx);
    const video = videoRef.current;
    if (video && video.readyState >= 2 && Number.isFinite(video.duration)) {
      const target = Math.min(FACTORY_BEATS[beatIdx].start, video.duration - 0.1);
      if (!video.seeking) video.currentTime = target;
    }
  }, []);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const mm = gsap.matchMedia();

      const onNavigate = (event) => selectBeat(event.detail);
      stage.addEventListener('factory-navigate', onNavigate);

      mm.add(pinQuery, () => {
        if (!automatic) return;
        stage.dataset.pinned = 'true';

        const camera = gsap.fromTo(
          stage.querySelector('.factory__camera'),
          { scale: 1.02, yPercent: -1 },
          { scale: 1.08, yPercent: 1, ease: 'none' }
        );

        const syncFromScroll = (self) => {
          const next = Math.min(
            FACTORY_BEATS.length - 1,
            Math.floor(self.progress * FACTORY_BEATS.length)
          );
          if (next === lastBeatRef.current) return;
          const prev = lastBeatRef.current;
          lastBeatRef.current = next;
          setIndex(next);

          // Cue video to the new beat while keeping automatic playback running
          const video = videoRef.current;
          const target = FACTORY_BEATS[next].start;
          if (
            video &&
            video.readyState >= 2 &&
            Number.isFinite(video.duration) &&
            !video.seeking &&
            (next < prev || video.currentTime < target || Math.abs(next - prev) > 1)
          ) {
            video.currentTime = Math.min(target, video.duration - 0.1);
          }
        };

        ScrollTrigger.create({
          id: 'factory-tour',
          trigger: stage,
          animation: camera,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 2.65)}`,
          pin: true,
          scrub: 0.45,
          invalidateOnRefresh: true,
          onEnter: syncFromScroll,
          onEnterBack: syncFromScroll,
          onUpdate: (self) => {
            if (self.isActive) syncFromScroll(self);
          },
        });

        return () => {
          delete stage.dataset.pinned;
          lastBeatRef.current = -1;
        };
      });

      return () => {
        mm.revert();
        stage.removeEventListener('factory-navigate', onNavigate);
      };
    },
    { scope: stageRef, dependencies: [automatic], revertOnUpdate: true }
  );

  const syncCaption = (event) => {
    const video = event.currentTarget;
    if (stageRef.current?.dataset.pinned === 'true') return;
    if (!playing || video.seeking) return;
    const next = FACTORY_BEATS.findLastIndex((beat) => video.currentTime >= beat.start);
    if (next >= 0 && next !== index) setIndex(next);
  };

  return (
    <section
      id="process"
      data-film-scene
      className="factory bg-[#19042c] text-[#fffaf0]"
      aria-labelledby="factory-title"
    >
      <div ref={stageRef} data-running={timedCaptions} className="factory__stage">
        <div className="factory__frame" data-film-frame>
          <div className="factory__camera absolute inset-0">
            <StoryVideo
              asset={VIDEO_MANIFEST.factoryProcessing}
              videoRef={videoRef}
              onTimeUpdate={syncCaption}
            />
          </div>
        </div>

        <div className="factory__content">
          <header>
            <p className="story-eyebrow text-[#ff8c4a]">THE PROCESS</p>
            <h2 id="factory-title" className="story-heading mt-3">
              Care Through Every Step.
            </h2>
            <p className="mt-4 max-w-md text-lg text-[#fff1d6]/90">
              Discover the people and processes behind the Aranya dairy journey.
            </p>
          </header>

          <div className="factory__beats">
            {FACTORY_BEATS.map((beat, beatIndex) => (
              <article
                key={beat.id}
                id={beat.id}
                data-factory-beat={beatIndex}
                data-beat-progress={(beatIndex + 0.35) / FACTORY_BEATS.length}
                data-current={beatIndex === index}
                className="factory__beat"
              >
                <p className="story-eyebrow text-[#ff8c4a]">{beat.label}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight">{beat.caption}</h3>
              </article>
            ))}
          </div>

          {timedCaptions && (
            <div role="group" aria-label="Factory moments" className="factory__progress">
              {FACTORY_BEATS.map((beat, beatIndex) => (
                <button
                  type="button"
                  key={beat.id}
                  aria-label={`Jump to ${beat.label}`}
                  aria-pressed={beatIndex === index}
                  onClick={() => selectBeat(beatIndex)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
