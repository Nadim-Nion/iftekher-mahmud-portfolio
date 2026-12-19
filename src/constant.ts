import { ChartNoAxesCombined, Target, TrendingUp, Users } from "lucide-react";

export const metrics = [
  { Icon: ChartNoAxesCombined, value: "$40M+", label: "Pipeline managed" },
  { Icon: Users, value: "600+", label: "Customers managed" },
  { Icon: TrendingUp, value: "40×", label: "ARR growth at Clerk AI" },
  { Icon: Target, value: "122%+", label: "Average quota attainment" },
];

// Hero Slider Image Type
export type HeroImage = {
  id: number;
  file: string;
  alt: string;
  position?: string;
};


export const heroImages: HeroImage[] = [
  {
    id: 1,
    file: "iftekhar-image1.webp",
    alt: "Iftekher Mahmud wearing a navy blue business suit",
    position: "center 15%",
  },
  {
    id: 2,
    file: "iftekhar-headshot.webp",
    alt: "Professional headshot of Iftekher Mahmud",
    position: "center top",
  },
];

// Navigation Links in Header Component
export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Featured Achievement", href: "#featured-achievement" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Credentials", href: "#credentials" },
  { label: "Gallery", href: "#gallery" },
];