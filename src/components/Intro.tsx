// import { ArrowDown, Download, MapPin } from "lucide-react";
// import { asset } from "../data";
// import { Gallery } from "../Gallery";
// import { metrics } from "../constant";

// export const Intro = () => {
//   return (
//     <>
//       <section className="grid items-center gap-10 py-11 md:grid-cols-2 lg:gap-16 lg:py-16 xl:py-20">
//         <div>
//           <p className="flex gap-2 items-center uppercase tracking-[.15em] text-xs font-bold">
//             <MapPin size={17} className="text-accent" />
//             Dhaka, Bangladesh
//           </p>
//           <h1 className="font-bold tracking-[-.075em] leading-[.93] my-6">
//             Iftekher
//             <br />
//             Mahmud<span>.</span>
//           </h1>
//           <p className="text-xl lg:text-2xl font-semibold tracking-tight">
//             B2B SaaS Sales & Customer Success
//           </p>
//           <p className="mt-4 max-w-[28em] text-stone-600 leading-relaxed lg:text-lg">
//             I help sales teams forecast revenue and work with customers from
//             their first demo through onboarding, renewal and expansion.
//           </p>
//           <div className="flex flex-wrap gap-3 mt-8">
//             <a href="#experience" className="pill bg-accent text-white">
//               Experience <ArrowDown size={17} />
//             </a>
//             <a className="pill" download href={asset("Iftekher-Mahmud.pdf")}>
//               Download CV <Download size={17} />
//             </a>
//           </div>
//         </div>
//         {/* <Gallery /> */}
//       </section>
//       <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 py-9 border-y border-black/15">
//         {metrics.map(({ Icon, value, label }) => (
//           <li
//             key={label}
//             className="even:border-l lg:not-first:border-l border-black/15 even:pl-4 lg:not-first:pl-8"
//           >
//             <div className="flex items-center gap-2 sm:gap-4">
//               <Icon className="text-accent size-5 sm:size-7" />
//               <strong className="text-2xl sm:text-4xl tracking-tighter">
//                 {value}
//               </strong>
//             </div>
//             <p className="text-xs sm:text-sm text-stone-600 mt-2">{label}</p>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

import { ArrowDown, Download, MapPin } from "lucide-react";
import { asset } from "../data";
import { metrics } from "../constant";
import { HeroSlider } from "./HeroSlider";

export const Intro = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="
          grid
          items-center
          gap-10
          py-11
          md:grid-cols-2
          lg:gap-16
          lg:py-16
          xl:py-20
        "
      >
        {/* Personal Information */}
        <div className="min-w-0">
          {/* Location */}
          <p className="flex gap-2 items-center uppercase tracking-[.15em] text-xs font-bold">
            <MapPin size={17} className="text-accent" />
            Dhaka, Bangladesh
          </p>

          {/* Name */}
          <h1 className="font-bold tracking-[-.075em] leading-[.93] my-6">
            Iftekher
            <br />
            Mahmud<span>.</span>
          </h1>

          {/* Professional Designation */}
          <p className="text-xl lg:text-2xl font-semibold tracking-tight">
            B2B SaaS Sales & Customer Success
          </p>

          {/* Professional Summary */}
          <p className="mt-4 max-w-[28em] text-stone-600 leading-relaxed lg:text-lg">
            I help sales teams forecast revenue and work with customers
            from their first demo through onboarding, renewal and
            expansion.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#experience"
              className="pill bg-accent text-white"
            >
              Experience
              <ArrowDown size={17} />
            </a>

            <a
              className="pill"
              download
              href={asset("Iftekher-Mahmud.pdf")}
            >
              Download CV
              <Download size={17} />
            </a>
          </div>
        </div>

        {/* Animated Hero Image Slider */}
        <HeroSlider />
      </section>

      {/* Professional Statistics */}
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 py-9 border-y border-black/15">
        {metrics.map(({ Icon, value, label }) => (
          <li
            key={label}
            className="even:border-l lg:not-first:border-l border-black/15 even:pl-4 lg:not-first:pl-8"
          >
            <div className="flex items-center gap-2 sm:gap-4">
              <Icon className="text-accent size-5 sm:size-7" />

              <strong className="text-2xl sm:text-4xl tracking-tighter">
                {value}
              </strong>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
};