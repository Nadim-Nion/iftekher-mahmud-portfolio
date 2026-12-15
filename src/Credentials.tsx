import { Eye, FileCheck2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset, groups } from "./data";

type Group = keyof typeof groups;
type Preview = { title: string; issuer: string; url: string; image: boolean };

export function Credentials() {
  const [group, setGroup] = useState<Group>("Certifications");
  const [preview, setPreview] = useState<Preview | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!preview) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [preview]);

  return (
    <section id="credentials" className="block-section">
      <h2>Credentials</h2>
      <div className="flex flex-wrap gap-2 my-6">
        {(Object.keys(groups) as Group[]).map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={key === group}
            onClick={() => setGroup(key)}
            className="pill aria-pressed:bg-black aria-pressed:text-white"
          >
            {key}
          </button>
        ))}
      </div>
      {group === "Leadership" && (
        <p className="mb-5">
          At the Army IBA Business &amp; Leadership Club, I started as a
          volunteer and later led the executive committee, managed event budgets
          and mentored incoming members.
        </p>
      )}
      <div className="grid md:grid-cols-2 gap-4">
        {groups[group].map(([id, title, issuer]) => (
          <button
            type="button"
            key={id}
            aria-haspopup="dialog"
            className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-black/15 hover:border-black p-5 text-left"
            onClick={() => {
              const image = group === "Leadership";
              setPreview({
                title,
                issuer,
                image,
                url: asset(id + (image ? ".webp" : ".pdf")),
              });
              dialog.current?.showModal();
            }}
          >
            <FileCheck2 aria-hidden="true" className="text-accent shrink-0" />
            <span className="grow font-bold">
              {title}
              <small className="block font-normal mt-1">{issuer}</small>
            </span>
            <Eye aria-hidden="true" className="shrink-0" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={preview?.title || "Credential preview"}
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto h-[90dvh] w-[95vw] max-w-5xl overflow-hidden rounded-2xl border-0 bg-white p-0 text-black shadow-2xl backdrop:bg-black/70"
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center gap-3 border-b border-black/10 px-4 py-3">
            <div className="min-w-0 grow">
              <h3 className="wrap-break-word text-base font-bold">
                {preview?.title}
              </h3>
              <p className="text-sm text-black/65">{preview?.issuer}</p>
            </div>
            {preview && (
              <a href={preview.url} download className="text-sm underline">
                Download
              </a>
            )}
            <button
              type="button"
              aria-label="Close credential preview"
              onClick={() => dialog.current?.close()}
              className="shrink-0 cursor-pointer rounded-full p-3 hover:bg-black/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <div className="min-h-0 flex-1 bg-slate-100">
            {preview &&
              (preview.image ? (
                <img
                  src={preview.url}
                  alt={preview.title}
                  className="h-full w-full object-contain p-3"
                />
              ) : (
                <iframe
                  src={preview.url}
                  title={preview.title}
                  className="block h-full w-full border-0"
                />
              ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
