import { useState } from "react";
import {
  tyfAchievement as achievement,
  achievementImageBase,
  achievementImages,
} from "../data";
import { AchievementModal } from "./AchievementModal";

const arrow =
  "h-11 w-11 rounded-full border border-white/60 bg-black/40 text-xl hover:bg-black/80 focus-visible:outline-white";

export function FeaturedAchievement() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const count = achievementImages.length;
  const current = achievementImages[index]!;
  const src = achievementImageBase + current.file;

  function move(step: number) {
    setIndex((previous) => (previous + step + count) % count);
  }

  return (
    <section
      id="featured-achievement"
      aria-labelledby="tyf-title"
      className="block-section scroll-mt-24"
    >
      {/* Section Heading */}
      <h2 id="featured-achievement-heading">
       Featured Achievement <span></span>
      </h2>
      <div className="grid items-center gap-8 lg:grid-cols-[45%_1fr] lg:gap-12">
        <figure
          aria-label="Telenor Youth Forum photos"
          className="relative overflow-hidden rounded-3xl bg-slate-950 text-white"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}
        >
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open full photo in a new tab: ${current.alt}`}
            className="block focus-visible:outline-offset-[-4px]"
          >
            <img
              src={src}
              alt={current.alt}
              className="aspect-square w-full object-contain"
            />
          </a>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div
              className="min-w-0 flex-1 basis-40"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="font-semibold">{current.title}</p>
              <p className="text-sm text-slate-200">{current.detail}</p>
              <span className="sr-only">
                Photo {index + 1} of {count}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous photo"
                className={arrow}
                onClick={() => move(-1)}
              >
                ←
              </button>
              <span aria-hidden="true" className="text-sm">
                {index + 1}/{count}
              </span>
              <button
                type="button"
                aria-label="Next photo"
                className={arrow}
                onClick={() => move(1)}
              >
                →
              </button>
            </div>
          </figcaption>
        </figure>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest">
            Featured achievement
          </p>
          <h2 id="tyf-title" className="mt-3 text-3xl font-bold sm:text-4xl">
            {achievement.title}
          </h2>
          <p className="mt-3 text-lg font-medium">{achievement.recognition}</p>
          <p className="mt-4 inline-block rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-900">
            {achievement.rank}
          </p>
          <p className="my-6 leading-7">{achievement.summary}</p>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="rounded-full bg-black px-6 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Read Full Story <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      {open && <AchievementModal onClose={() => setOpen(false)} />}
    </section>
  );
}
