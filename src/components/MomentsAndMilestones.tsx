import { Award, Mic2, UsersRound } from "lucide-react";
import { Gallery } from "../Gallery";

const highlights = [
  {
    Icon: Award,
    title: "Competitions & achievements",
    description:
      "Milestones from competitions, recognition and professional accomplishments.",
  },
  {
    Icon: Mic2,
    title: "Public speaking",
    description:
      "Sharing ideas, presenting perspectives and engaging with diverse audiences.",
  },
  {
    Icon: UsersRound,
    title: "Leadership & collaboration",
    description:
      "Building relationships, working with teams and contributing to shared goals.",
  },
];

const MomentsAndMilestones = () => {
  return (
    <section
      id="milestones"
      aria-labelledby="milestones-heading"
      className="scroll-mt-24 border-b border-black/15 py-12 md:py-16 xl:py-20"
    >
      {/* Section Heading */}
      <h2 id="milestones-heading">
        Moments & Milestones<span>.</span>
      </h2>

      {/* Two Column Layout */}
      <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16 xl:gap-20">

        {/* Left Column — Gallery Slider */}
        <div className="min-w-0">
          <Gallery />
        </div>

        {/* Right Column — Description & Highlights */}
        <div className="min-w-0">

          {/* Section Description */}
          <p className="max-w-[32em] text-base leading-relaxed text-stone-600 lg:text-lg">
            A collection of experiences that have shaped my journey
            through leadership, public speaking, competitions and
            professional growth.
          </p>

          {/* Professional Highlights */}
          <ul className="mt-7 divide-y divide-black/10">
            {highlights.map(({ Icon, title, description }) => (
              <li
                key={title}
                className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
              >
                {/* Highlight Icon */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent sm:size-11">
                  <Icon
                    size={20}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                {/* Highlight Information */}
                <div>
                  <h3 className="text-base font-semibold tracking-tight lg:text-lg">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-stone-600">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MomentsAndMilestones;