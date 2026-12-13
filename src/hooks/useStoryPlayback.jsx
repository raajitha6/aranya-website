import { createContext, useContext, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const StoryPlaybackContext = createContext(null);

export function StoryPlaybackProvider({ rootRef, onChapterChange, children }) {
  const [active, setActive] = useState('heroDrone');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const stages = [...root.querySelectorAll('[data-story-media]')];
    const closing = [...root.querySelectorAll('#products, #delivery, #story, #final-cta')];
    let previousChapter;
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const center = height / 2;
      let activeKey = null;
      let chapterId;
      let best = Infinity;

      const bounds = stages.map((stage) => stage.closest('[data-film-frame]').getBoundingClientRect());
      stages.forEach((stage, index) => {
        const { top, bottom } = bounds[index];
        const key = stage.dataset.storyMedia;
        const next = stages[index + 1]?.closest('[data-film-scene]');
        const uncovered = Math.min(bottom, height, next?.getBoundingClientRect().top ?? height);
        const visibleHeight = uncovered - Math.max(top, 0);
        const distance = Math.max(top - center, center - uncovered, 0);
        if (visibleHeight > Math.min(80, height * 0.15) && distance <= best) {
          activeKey = key;
          chapterId = stage.closest('[data-film-scene]')?.id;
          best = distance;
        }
      });

      const closingSection = closing.findLast((section) => section.getBoundingClientRect().top <= center);
      if (closingSection) chapterId = closingSection.id;
      if (chapterId && chapterId !== previousChapter) {
        previousChapter = chapterId;
        onChapterChange(chapterId);
      }
      if (activeKey) setActive(activeKey);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    ScrollTrigger.addEventListener('refresh', schedule);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ScrollTrigger.removeEventListener('refresh', schedule);
    };
  }, [rootRef, onChapterChange]);

  return (
    <StoryPlaybackContext.Provider value={{ active, canPlay: true, automatic: true, manual: false, blocked: null }}>
      {children}
    </StoryPlaybackContext.Provider>
  );
}

export function useStoryPlayback() {
  return useContext(StoryPlaybackContext);
}
