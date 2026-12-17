import { useEffect, useRef, useState } from "react";
import type { TouchEvent, KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import { asset } from "../data";
import { heroImages } from "../constant";

// Slider Configuration
const SLIDE_INTERVAL = 4000;
const SWIPE_THRESHOLD = 50;

export const HeroSlider = () => {
  // Slider States
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  // Touch References
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const totalSlides = heroImages.length;

  // Respect Reduced Motion Preference
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (mediaQuery.matches) {
      setIsPaused(true);
    }

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        setIsPaused(true);
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Pause Slider When Browser Tab Is Hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };

    handleVisibilityChange();

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  // Automatic Image Sliding
  useEffect(() => {
    if (
      isPaused ||
      isHovered ||
      isTouching ||
      !isPageVisible ||
      totalSlides <= 1
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL);

    return () => window.clearTimeout(timer);
  }, [
    currentSlide,
    isPaused,
    isHovered,
    isTouching,
    isPageVisible,
    totalSlides,
  ]);

  // Previous Image
  const handlePrevious = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide(
      (prev) => (prev - 1 + totalSlides) % totalSlides
    );
  };

  // Next Image
  const handleNext = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  // Navigate to Specific Image
  const handleGoToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Toggle Autoplay
  const handleTogglePlay = () => {
    setIsPaused((prev) => !prev);
  };

  // Keyboard Navigation
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  // Touch Start
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;

    setIsTouching(true);

    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  // Reset Touch References
  const resetTouch = () => {
    touchStartX.current = null;
    touchStartY.current = null;

    setIsTouching(false);
  };

  // Touch End
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      resetTouch();
      return;
    }

    const differenceX =
      touchStartX.current - event.changedTouches[0].clientX;

    const differenceY =
      touchStartY.current - event.changedTouches[0].clientY;

    // Prevent Interference with Vertical Scrolling
    if (
      Math.abs(differenceX) > SWIPE_THRESHOLD &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      if (differenceX > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }

    resetTouch();
  };

  // Handle Empty Image Collection
  if (totalSlides === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Iftekher Mahmud photographs"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full min-w-0"
    >
      {/* Slider Container */}
      <div
        className="
          relative isolate overflow-hidden
          rounded-2xl sm:rounded-3xl
          bg-stone-100
          touch-pan-y
        "
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={resetTouch}
      >
        {/* Animated Image Track */}
        <div
          className="
            flex
            aspect-[4/5]
            sm:aspect-[4/3]
            md:aspect-square
            transition-transform
            duration-700
            ease-[cubic-bezier(0.65,0,0.35,1)]
            motion-reduce:transition-none
          "
          style={{
            transform: `translate3d(-${currentSlide * 100}%, 0, 0)`,
          }}
        >
          {heroImages.map((image, index) => (
            <div
              key={image.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${totalSlides}`}
              aria-hidden={currentSlide !== index}
              className="
                relative
                h-full
                w-full
                shrink-0
                overflow-hidden
              "
            >
              {/* Hero Image */}
              <img
                src={asset(image.file)}
                alt={image.alt}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                style={{
                  objectPosition: image.position ?? "center",
                }}
                className={`
                  block
                  h-full
                  w-full
                  object-cover
                  select-none
                  transition-transform
                  duration-[4500ms]
                  ease-out
                  motion-reduce:transition-none
                  motion-reduce:scale-100
                  ${
                    currentSlide === index
                      ? "scale-105"
                      : "scale-100"
                  }
                `}
              />
            </div>
          ))}
        </div>

        {/* Bottom Gradient Overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0
            h-28 sm:h-32
            bg-gradient-to-t
            from-black/50
            via-black/15
            to-transparent
          "
        />

        {/* Slider Controls */}
        {totalSlides > 1 && (
          <>
            {/* Play & Pause Button */}
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={
                isPaused ? "Play slideshow" : "Pause slideshow"
              }
              className="
                absolute right-4 top-4
                sm:right-5 sm:top-5
                flex size-10
                items-center justify-center
                rounded-full
                border border-white/30
                bg-black/20
                text-white
                backdrop-blur-sm
                transition-colors duration-300
                hover:bg-black/50
                focus-visible:outline-2
                focus-visible:outline-white
              "
            >
              {isPaused ? (
                <Play size={16} />
              ) : (
                <Pause size={16} />
              )}
            </button>

            {/* Bottom Navigation */}
            <div
              className="
                absolute inset-x-0 bottom-0
                flex items-center justify-between
                gap-3
                p-4 sm:p-5 lg:p-6
              "
            >
              {/* Animated Pagination Indicators */}
              <div className="flex flex-wrap items-center">
                {heroImages.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => handleGoToSlide(index)}
                    aria-label={`Go to image ${index + 1}`}
                    aria-current={
                      currentSlide === index ? "true" : undefined
                    }
                    className="
                      flex h-8 min-w-5
                      items-center justify-center
                      px-1
                      rounded-full
                      focus-visible:outline-2
                      focus-visible:outline-white
                    "
                  >
                    <span
                      className={`
                        block
                        h-1.5
                        rounded-full
                        transition-all
                        duration-500
                        motion-reduce:transition-none
                        ${
                          currentSlide === index
                            ? "w-7 sm:w-9 bg-white"
                            : "w-1.5 bg-white/50 hover:bg-white"
                        }
                      `}
                    />
                  </button>
                ))}
              </div>

              {/* Previous & Next Buttons */}
              <div className="flex shrink-0 items-center gap-2">
                {/* Previous Button */}
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous photograph"
                  className="
                    flex size-10 sm:size-11
                    items-center justify-center
                    rounded-full
                    border border-white/50
                    bg-black/15
                    text-white
                    backdrop-blur-sm
                    transition-all duration-300
                    hover:bg-white
                    hover:text-black
                    active:scale-90
                    focus-visible:outline-2
                    focus-visible:outline-white
                  "
                >
                  <ArrowLeft size={18} strokeWidth={1.7} />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="
                    flex size-10 sm:size-11
                    items-center justify-center
                    rounded-full
                    border border-white/50
                    bg-black/15
                    text-white
                    backdrop-blur-sm
                    transition-all duration-300
                    hover:bg-white
                    hover:text-black
                    active:scale-90
                    focus-visible:outline-2
                    focus-visible:outline-white
                  "
                >
                  <ArrowRight size={18} strokeWidth={1.7} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};