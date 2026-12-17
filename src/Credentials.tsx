import { Eye, FileCheck2, X } from "lucide-react";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { asset, groups } from "./data";
import { Gallery } from "./Gallery";

pdfjs.GlobalWorkerOptions.workerSrc = worker;

type Group = keyof typeof groups;

type Preview = {
  title: string;
  issuer: string;
  url: string;
  image: boolean;
};

type ThumbnailProps = {
  url: string;
  title: string;
  image: boolean;
};

// Credential Thumbnail
function CredentialThumbnail({ url, title, image }: ThumbnailProps) {
  const container = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [width, setWidth] = useState(280);

  // Load thumbnails when they approach the viewport
  useEffect(() => {
    const element = container.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Responsive thumbnail width
  useEffect(() => {
    const element = container.current;

    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(1, Math.floor(entry.contentRect.width - 24)));
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="
        relative flex aspect-4/3 w-full
        items-center justify-center
        overflow-hidden rounded-xl
        border border-black/10
        bg-slate-100
      "
    >
      {/* Error fallback */}
      {failed ? (
        <FileCheck2 size={48} className="text-black/30" />
      ) : visible ? (
        image ? (
          // Leadership image thumbnail
          <img
            src={url}
            alt={title}
            loading="lazy"
            onError={() => setFailed(true)}
            className="
              h-full w-full object-contain p-3
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          // PDF first-page thumbnail
          <div
            className="
              pointer-events-none
              flex h-full w-full
              items-center justify-center
              transition-transform duration-500
              group-hover:scale-105
            "
          >
            <Document
              file={url}
              onLoadError={() => setFailed(true)}
              loading={
                <div className="text-sm text-black/40">Loading preview...</div>
              }
              error={null}
              className="
                flex h-full w-full
                items-center justify-center
              "
            >
              <Page
                pageNumber={1}
                width={width}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                onRenderError={() => setFailed(true)}
                loading={null}
                className="
                  flex h-full w-full
                  items-center justify-center
                  [&_canvas]:h-auto!
                  [&_canvas]:w-auto!
                  [&_canvas]:max-h-[92%]
                  [&_canvas]:max-w-[92%]
                  [&_canvas]:object-contain
                  [&_canvas]:shadow-md
                "
              />
            </Document>
          </div>
        )
      ) : (
        <div className="h-full w-full animate-pulse bg-slate-200" />
      )}

      {/* Hover overlay */}
      <div
        className="
          pointer-events-none absolute inset-0
          flex items-center justify-center
          bg-black/40 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
          group-focus-visible:opacity-100
        "
      >
        <span
          className="
            inline-flex items-center gap-2
            rounded-full bg-white
            px-5 py-2.5
            text-sm font-semibold text-black
            shadow-lg
          "
        >
          <Eye size={18} />
          View Credential
        </span>
      </div>
    </div>
  );
}

// Credentials Section
export function Credentials() {
  const [group, setGroup] = useState<Group>("Certifications");

  const [preview, setPreview] = useState<Preview | null>(null);

  const dialog = useRef<HTMLDialogElement>(null);

  // Prevent background scrolling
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

      {/* Category Filters */}
      <div className="my-6 flex flex-wrap gap-2">
        {(Object.keys(groups) as Group[]).map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={key === group}
            onClick={() => setGroup(key)}
            className="
              pill cursor-pointer
              aria-pressed:bg-black
              aria-pressed:text-white
            "
          >
            {key}
          </button>
        ))}
      </div>

      {/* Leadership Description */}
      {group === "Leadership" && (
        <p className="mb-5">
          At the Army IBA Business &amp; Leadership Club, I started as a
          volunteer and later led the executive committee, managed event budgets
          and mentored incoming members.
        </p>
      )}

      {/* Credential Cards */}
      <div
        className="
          grid grid-cols-1 gap-5
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {groups[group].map(([id, title, issuer]) => {
          const image = group === "Leadership";

          const url = asset(id + (image ? ".webp" : ".pdf"));

          return (
            <button
              type="button"
              key={`${group}-${id}`}
              aria-haspopup="dialog"
              aria-label={`Preview ${title}`}
              onClick={() => {
                setPreview({
                  title,
                  issuer,
                  image,
                  url,
                });

                dialog.current?.showModal();
              }}
              className="
                group flex h-full w-full
                cursor-pointer flex-col
                overflow-hidden rounded-2xl
                border border-black/15
                bg-white p-3 text-left
                transition-all duration-300
                hover:-translate-y-1
                hover:border-black/40
                hover:shadow-lg
                focus-visible:outline-2
                focus-visible:outline-offset-4
              "
            >
              {/* Credential Thumbnail */}
              <CredentialThumbnail
                key={url}
                url={url}
                title={title}
                image={image}
              />

              {/* Credential Information */}
              <div
                className="
                  flex w-full grow
                  items-start gap-3
                  px-2 pb-2 pt-4
                "
              >
                <div className="min-w-0 grow">
                  <h3
                    className="
                      text-base font-bold
                      leading-snug
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-2 text-sm
                      leading-relaxed
                      text-black/60
                    "
                  >
                    {issuer}
                  </p>
                </div>

                <span
                  className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-full bg-black/5
                    transition-colors duration-300
                    group-hover:bg-black
                    group-hover:text-white
                  "
                >
                  <Eye size={18} aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full Credential Preview Modal */}
      <dialog
        ref={dialog}
        aria-label={preview?.title || "Credential preview"}
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="
          fixed inset-0 m-auto
          h-[90dvh] w-[95vw] max-w-5xl
          overflow-hidden rounded-2xl
          border-0 bg-white p-0
          text-black shadow-2xl
          backdrop:bg-black/70
        "
      >
        <div className="flex h-full flex-col">
          {/* Modal Header */}
          <header
            className="
              flex items-center gap-3
              border-b border-black/10
              px-4 py-3
            "
          >
            <div className="min-w-0 grow">
              <h3 className="wrap-break-word text-base font-bold">
                {preview?.title}
              </h3>

              <p className="text-sm text-black/65">{preview?.issuer}</p>
            </div>

            {/* Download */}
            {preview && (
              <a
                href={preview.url}
                download
                className="
                  shrink-0 text-sm
                  font-medium underline
                "
              >
                Download
              </a>
            )}

            {/* Close */}
            <button
              type="button"
              aria-label="Close credential preview"
              onClick={() => dialog.current?.close()}
              className="
                shrink-0 cursor-pointer
                rounded-full p-3
                hover:bg-black/10
              "
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          {/* Full Preview Content */}
          <div className="min-h-0 flex-1 bg-slate-100">
            {preview &&
              (preview.image ? (
                <img
                  src={preview.url}
                  alt={preview.title}
                  className="
                    h-full w-full
                    object-contain p-3
                  "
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
