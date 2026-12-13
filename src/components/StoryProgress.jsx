import { STORY_CHAPTERS } from '../data/homepageData';
import { scrollToSection } from '../utils/scrollNavigation';

const INTRO_IDS = new Set(['hero', 'farm', 'transport', 'receiving', 'process']);
const PERMANENT_PROGRESS_IDS = new Set(['hero', 'products', 'delivery', 'story', 'final-cta']);

export default function StoryProgress({ activeSectionId }) {
  if (INTRO_IDS.has(activeSectionId)) return null;

  const visibleChapters = STORY_CHAPTERS.filter((c) => PERMANENT_PROGRESS_IDS.has(c.id));
  const foundIndex = visibleChapters.findIndex((c) => c.id === activeSectionId);
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;

  return (
    <nav
      aria-label="Story chapter progress"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1.5 md:flex lg:right-6"
    >
      <ol className="flex flex-col items-center gap-1.5">
        {visibleChapters.map((chapter, idx) => {
          const isCurrent = idx === currentIndex;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                title={`${chapter.number} · ${chapter.label}`}
                aria-label={`Jump to chapter ${chapter.number}: ${chapter.label}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => scrollToSection(`#${chapter.id}`)}
                className="group flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'h-3 w-3 bg-[#ff5700] ring-4 ring-[#ff5700]/25'
                      : 'h-2 w-2 bg-[#ff5700]/40 group-hover:scale-125 group-hover:bg-[#ff5700]'
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
