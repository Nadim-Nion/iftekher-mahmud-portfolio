import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { asset, photos } from "./data";

export const Gallery = () => {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  return (
    <figure
      aria-label="Awards and presentations"
      className="relative isolate overflow-hidden rounded-[1.6rem] bg-stone-200 aspect-[1.08] lg:aspect-[1.02]"
    >
      <img
        src={asset(photo.file)}
        alt={photo.alt}
        className={
          "absolute size-full " +
          (index === 0
            ? "object-cover object-[29%_center] scale-[1.15]"
            : "object-contain")
        }
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/95 via-black/60 to-transparent px-4 pb-5 pt-16 text-white sm:p-7 sm:pt-24">
        <div aria-live="polite">
          <strong className="text-sm sm:text-lg">{photo.title}</strong>
          <p className="text-xs sm:text-sm mt-1">{photo.detail}</p>
        </div>
        <div className="flex gap-2">
          {[ArrowLeft, ArrowRight].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? "Next photo" : "Previous photo"}
              onClick={() =>
                setIndex((index + photos.length + (i ? 1 : -1)) % photos.length)
              }
              className="grid place-items-center size-9 sm:size-11 rounded-full border border-white/65 hover:bg-white hover:text-black"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
};
