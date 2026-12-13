import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Loads and autoplays every story video muted and inline as soon as the site opens,
 * with no play/pause UI required.
 */
export default function StoryVideo({ asset, videoRef, onTimeUpdate, onReadyToPlay }) {
  const localRef = useRef(null);
  const ref = videoRef ?? localRef;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resolveSrc = useCallback(() => {
    const mobile = asset.mobileSrc && window.matchMedia('(max-width: 767px)').matches;
    return mobile ? asset.mobileSrc : asset.src;
  }, [asset]);

  const startPlayback = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    if (!video.paused) return;
    const promise = video.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch((error) => {
        if (error.name !== 'AbortError') {
          const resume = () => {
            video.muted = true;
            video.play().catch(() => {});
          };
          window.addEventListener('pointerdown', resume, { once: true, passive: true });
        }
      });
    }
  }, [ref]);

  useEffect(() => {
    if (!mounted) return undefined;
    const video = ref.current;
    if (!video) return undefined;
    const src = resolveSrc();
    if (video.getAttribute('src') !== src) {
      video.setAttribute('src', src);
      video.load();
    }
    startPlayback();
    return undefined;
  }, [mounted, resolveSrc, startPlayback, ref]);

  return (
    <div data-story-media={asset.key} className="story-media absolute inset-0">
      <video
        ref={ref}
        aria-label={asset.alt}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        poster={asset.poster}
        onLoadedData={startPlayback}
        onCanPlay={startPlayback}
        onPlaying={() => onReadyToPlay?.()}
        onTimeUpdate={onTimeUpdate}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: asset.objectPosition }}
      />
    </div>
  );
}
