import { useEffect, useRef } from "react";
import { TAcheivementLesson, TAcheivementStory } from "../types";
import { tyfAchievement as achievement } from "../data";

type Props = { onClose: () => void };

export function AchievementModal({ onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="tyf-story-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[85dvh] w-[92vw] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-black/60"
    >
      <div>
        <header className="sticky top-0 flex items-center justify-between gap-3 border-b bg-white px-5 py-4">
          <h2 id="tyf-story-title" className="text-xl font-bold">
            {achievement.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-lg border px-3 hover:bg-slate-100"
          >
            Close
          </button>
        </header>
        <div className="space-y-6 p-5 leading-7 sm:p-8">
          {achievement.story.map(({ heading, text }: TAcheivementStory) => (
            <section key={heading}>
              <h3 className="mb-2 text-lg font-semibold">{heading}</h3>
              <p className="text-slate-700">{text}</p>
            </section>
          ))}
          <section>
            <h3 className="mb-2 text-lg font-semibold">What I learned</h3>
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              {achievement.lessons.map((lesson: TAcheivementLesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </dialog>
  );
}
