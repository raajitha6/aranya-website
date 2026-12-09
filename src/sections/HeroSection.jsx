import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { BRAND } from '../data/brand';
import { HERO_DATA } from '../data/sections';

const chapters = [
  {
    eyebrow: '01 · The countryside',
    title: 'Rooted in the rhythm of the land.',
    copy: 'From the green fields and quiet villages of rural Andhra Pradesh.',
  },
  {
    eyebrow: '02 · The dairy journey',
    title: 'A careful journey, from farm to dairy.',
    copy: 'Collected fresh from the farm and carried onward with care.',
  },
  {
    eyebrow: '03 · The pour',
    title: 'A moment of pure goodness.',
    copy: "Nature's goodness in every drop.",
  },
  {
    eyebrow: '04 · Aranya',
    title: 'Made for your everyday table.',
    copy: "Meet Aranya milk. Nature's goodness in every drop.",
  },
];

function ChapterCopy({ chapter, className = '' }) {
  return (
    <div className={`max-w-xl ${className}`}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-molten-core sm:text-xs">
        {chapter.eyebrow}
      </p>
      <h2 className="mt-4 font-editorial text-3xl font-medium leading-tight text-violet-ink sm:text-5xl lg:text-6xl">
        {chapter.title}
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-violet-ink/75 sm:text-lg">
        {chapter.copy}
      </p>
    </div>
  );
}

export default function HeroSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const timelineRef = useRef(null);
  const scenesRef = useRef([]);
  const copiesRef = useRef([]);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!section || !video) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let context;
    let disposed = false;
    let initialized = false;
    let readyHandler;

    const setup = () => {
      if (disposed || initialized || !Number.isFinite(video.duration) || video.duration <= 0) return;
      initialized = true;
      video.pause();
      context?.revert();
      context = gsap.context(() => {
        const scenes = scenesRef.current;
        const copies = copiesRef.current;
        gsap.set(scenes.slice(1), { autoAlpha: 0 });
        gsap.set(copies.slice(1), { autoAlpha: 0, y: 20 });

        const timeline = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          onComplete: () => onNavigate?.(HERO_DATA.ctaHref),
        });
        timelineRef.current = timeline;

        timeline
          .to({}, { duration: 2.8 })
          .to(scenes[0], { autoAlpha: 0, duration: 0.18 }, 'journey')
          .to(scenes[1], { autoAlpha: 1, duration: 0.2 }, 'journey')
          .to(copies[0], { autoAlpha: 0, y: -16, duration: 0.16 }, 'journey')
          .to(copies[1], { autoAlpha: 1, y: 0, duration: 0.2 }, 'journey+=0.04')
          .to({}, { duration: 1.8 })
          .to(scenes[1], { autoAlpha: 0, duration: 0.18 }, 'pour')
          .to(scenes[2], { autoAlpha: 1, duration: 0.2 }, 'pour')
          .to(copies[1], { autoAlpha: 0, y: -16, duration: 0.16 }, 'pour')
          .to(copies[2], { autoAlpha: 1, y: 0, duration: 0.2 }, 'pour+=0.04')
          .to(video, { currentTime: video.duration, duration: 4.8, ease: 'none' }, 'pour')
          .to({}, { duration: 1.8 })
          .to(scenes[2], { autoAlpha: 0, duration: 0.18 }, 'reveal')
          .to(scenes[3], { autoAlpha: 1, duration: 0.22 }, 'reveal')
          .to(copies[2], { autoAlpha: 0, y: -16, duration: 0.16 }, 'reveal')
          .to(copies[3], { autoAlpha: 1, y: 0, duration: 0.22 }, 'reveal+=0.04');
      }, section);
    };

    readyHandler = setup;
    video.addEventListener('loadedmetadata', readyHandler);
    video.addEventListener('durationchange', readyHandler);
    if (video.readyState >= 1) setup();

    return () => {
      disposed = true;
      video.removeEventListener('loadedmetadata', readyHandler);
      video.removeEventListener('durationchange', readyHandler);
      context?.revert();
      timelineRef.current = null;
    };
  }, []);

  const handleExplore = (event) => {
    event.preventDefault();
    if (onNavigate) onNavigate(HERO_DATA.ctaHref);
    else document.querySelector(HERO_DATA.ctaHref)?.scrollIntoView({ behavior: 'smooth' });
  };

  const setSceneRef = (index) => (element) => { scenesRef.current[index] = element; };
  const setCopyRef = (index) => (element) => { copiesRef.current[index] = element; };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] bg-violet-ink text-gold motion-reduce:h-auto"
      aria-label="Aranya brand story"
    >
      <div className="relative h-[100svh] overflow-hidden motion-reduce:hidden">
        {/* Chapter 1: countryside illustration */}
        <div ref={setSceneRef(0)} aria-hidden="true" className="absolute inset-0">
          <img
            src="/images/countryside-background.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff1d6]/95 via-[#fff1d6]/75 to-transparent sm:via-[#fff1d6]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff1d6]/35 via-transparent to-[#fff1d6]/15" />
        </div>

        {/* Chapter 2: a clean, editorial farm-to-dairy route */}
        <div ref={setSceneRef(1)} aria-hidden="true" className="absolute inset-0 bg-[#fff1d6] opacity-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(255,87,0,0.12),transparent_42%),linear-gradient(135deg,#fff1d6,#f3dfc3_58%,#e6c79f)]" />
          <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(176deg,transparent_0_12%,rgba(84,13,145,0.08)_12.2%_13%,transparent_13.2%),linear-gradient(165deg,#72864e,#465b38)]" />
          <div className="absolute inset-0 flex items-center justify-center px-6 pt-16">
            <div className="relative w-full max-w-5xl">
              <div className="absolute left-[13%] right-[13%] top-1/2 hidden border-t border-dashed border-amarklor-violet/45 sm:block" />
              <div className="relative grid grid-cols-3 gap-3 sm:gap-12">
                {[
                  ['01', 'Farm', 'Freshly collected'],
                  ['02', 'Journey', 'Handled with care'],
                  ['03', 'Dairy', 'Ready for your home'],
                ].map(([number, title, caption]) => (
                  <div key={number} className="flex flex-col items-center text-center">
                    <span className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-amarklor-violet/25 bg-[#fffaf0] text-sm font-semibold text-molten-core shadow-sm sm:h-20 sm:w-20 sm:text-base">
                      {number}
                    </span>
                    <span className="font-editorial text-lg text-violet-ink sm:text-3xl">{title}</span>
                    <span className="mt-1 text-[10px] text-violet-ink/60 sm:text-sm">{caption}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 3: approved, fixed milk pour clip */}
        <div ref={setSceneRef(2)} aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#c5ecff] opacity-0">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/milk-pouring.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff1d6]/90 via-[#fff1d6]/45 to-transparent" />
        </div>

        {/* Chapter 4: bottle with a responsive logo sticker overlay */}
        <div ref={setSceneRef(3)} aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,#fff9ec_0%,#f9e8cd_36%,#edcea5_72%,#e6c89f_100%)] opacity-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_105%,rgba(120,79,42,0.18),transparent_44%)]" />
          <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-4 px-5 pt-14 sm:justify-between sm:gap-8 sm:px-12 lg:px-16">
            <div className="z-10 hidden max-w-lg sm:block">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amarklor-violet">Aranya · Fresh milk</span>
              <p className="mt-5 font-editorial text-4xl leading-tight text-violet-ink lg:text-6xl">Nature’s goodness in every drop.</p>
            </div>
            {/* Visible bottle bounds in milk-bottle.png (alpha > 128): x 664–1007, y 10–909 of 1672×941. */}
            <div className="relative h-[min(78svh,760px)] aspect-[343/899] w-auto shrink-0 sm:h-[88svh]">
              <div className="absolute inset-0 drop-shadow-[0_24px_24px_rgba(86,61,36,0.24)]">
                <img src="/brand/milk-bottle.png" alt="Aranya milk bottle" className="absolute left-[-193.6%] top-[-1.1%] h-[274.3%] w-[487.5%] max-w-none" />
              </div>
              {/* Label coordinates are relative to measured visible bottle bounds, centered on the cylindrical body. */}
              <div className="absolute left-[22%] top-[59%] z-10 flex h-[13%] w-[56%] items-center justify-center overflow-hidden rounded-[48%/18%] border border-[#d5b984]/80 bg-[linear-gradient(90deg,#d7c29a_0%,#f5e8ca_13%,#fff8e8_38%,#f8edda_62%,#dfc79b_100%)] shadow-[0_2px_5px_rgba(69,47,25,0.28),inset_0_1px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(129,91,47,0.16)]">
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[16%] rounded-[50%] bg-gradient-to-r from-[#a88550]/30 to-transparent" />
                <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[16%] rounded-[50%] bg-gradient-to-l from-[#a88550]/25 to-transparent" />
                <img src={BRAND.logoSrc} alt="" className="relative z-10 w-[76%] -translate-y-[2%] object-contain" />
                <span aria-hidden="true" className="absolute inset-x-[8%] top-[8%] h-px bg-white/75" />
              </div>
            </div>
          </div>
          <p className="absolute bottom-8 left-0 right-0 text-center font-editorial text-lg text-violet-ink sm:hidden">Nature’s goodness in every drop.</p>
        </div>

        {/* Chapter copy */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center px-6 sm:px-12 lg:px-20">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.eyebrow}
              ref={setCopyRef(index)}
              className={`absolute inset-0 flex items-center px-6 sm:px-12 lg:px-20 ${index === 0 ? '' : 'opacity-0'} ${index === 3 ? 'text-gold' : ''}`}
            >
              <ChapterCopy chapter={chapter} className={index === 3 ? 'sm:hidden' : ''} />
            </div>
          ))}
        </div>

        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10">
          <img src={BRAND.logoSrc} alt={BRAND.logoAlt} className="h-9 w-auto object-contain sm:h-11" />
          <button type="button" onClick={() => timelineRef.current?.progress(1)} className="text-[9px] font-semibold uppercase tracking-[0.2em] text-violet-ink/65 underline decoration-violet-ink/25 underline-offset-4 hover:text-molten-core focus-visible:outline focus-visible:outline-2 focus-visible:outline-molten-core sm:text-[10px]">Skip film</button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between border-t border-violet-ink/10 px-6 py-4 text-[9px] uppercase tracking-[0.2em] text-violet-ink/55 sm:px-10 sm:text-[10px]">
          <span>Andhra Pradesh · India</span>
          <a href={HERO_DATA.ctaHref} onClick={handleExplore} className="pointer-events-auto inline-flex items-center gap-2 hover:text-molten-core focus-visible:outline focus-visible:outline-2 focus-visible:outline-molten-core">
            Explore Aranya <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Reduced-motion layout keeps all four chapters available without scroll animation. */}
      <div className="hidden space-y-0 motion-reduce:block">
        {chapters.map((chapter, index) => (
          <article key={chapter.eyebrow} className="relative flex min-h-[75svh] items-center overflow-hidden bg-[#fff1d6] px-6 py-24 sm:px-12">
            {index === 0 && <img src="/images/countryside-background.png" alt="Andhra Pradesh countryside" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
            {index === 2 && <video src="/videos/milk-pouring.mp4" controls muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-30" />}
            {index === 3 && <img src="/brand/milk-bottle.png" alt="Aranya milk bottle" className="absolute bottom-0 right-4 h-[55svh] w-1/2 object-contain" />}
            <ChapterCopy chapter={chapter} className="relative z-10" />
          </article>
        ))}
      </div>
    </section>
  );
}
