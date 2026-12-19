export const email = "iftekhermahmud7@gmail.com";
export const linkedin = "https://www.linkedin.com/in/iftekher-maruf/";
export const asset = (file: string) => import.meta.env.BASE_URL + file;
export const achievementImageBase = import.meta.env.BASE_URL;

export const photos = [
  // {
  //   file: "stage.jpg",
  //   title: "Telenor Youth Forum",
  //   detail: "Grand finalist · Bangladesh, 2018",
  //   alt: "Iftekher presenting his pitch on stage",
  // },
  // {
  //   file: "crest.webp",
  //   title: "Telenor Youth Forum",
  //   detail: "Top 8 of 1,400 participants",
  //   alt: "Wooden finalist plaque",
  // },
  {
    file: "market.webp",
    title: "Marketiniac",
    detail: "Business case competition · Judge",
    alt: "Award for judging Marketiniac",
  },
  {
    file: "hult.webp",
    title: "Hult Prize",
    detail: "Army IBA · Campus judge",
    alt: "Hult Prize appreciation award",
  },
];
export const roles = [
  {
    company: "Optimizely",
    role: "Sales Operations Manager, North America",
    dates: "Mar – Aug 2026",
    body: "I worked with seven sales leaders, 38 account executives and eight sales development reps across four segments. My Salesforce and Clari dashboards cut manual reporting by 90%. Reviewing deals across a $40M+ pipeline helped improve forecast accuracy by 13%.",
  },
  {
    company: "Clerk AI",
    role: "Mid-Market Account Executive",
    dates: "May 2022 – Oct 2025",
    body: "As the first sales and customer success hire, I took customers from discovery calls through onboarding and renewals. I helped grow annual recurring revenue from $50K to $2M in 2.5 years and managed over 600 accounts across North America, the UK and Europe.",
  },
  {
    company: "One Little Web",
    role: "Sales & Customer Success Executive",
    dates: "Jun 2021 – Apr 2022",
    body: "I qualified prospects, ran discovery calls and helped clients choose SEO services. Combining outbound calls with targeted email and video campaigns increased qualified leads by 45%.",
  },
];
export const skills = [
  [
    "Sales & forecasting",
    "Salesforce, HubSpot, Pipedrive, Clari, 6sense, Apollo",
  ],
  ["Customer analytics", "Amplitude, Metabase, Intercom"],
  ["Project delivery", "Notion, Linear, Jira, Slack, DocuSign"],
  ["Languages", "Bengali (native), English (IELTS 7.5), Hindi (intermediate)"],
];
export const groups = {
  Certifications: [
    [
      "google",
      "Google Project Management Professional Certificate",
      "Google · Coursera",
    ],
    ["prompts", "One Million Prompters", "Dubai Future Foundation"],
    [
      "sdg",
      "Beyond the Sustainable Development Goals",
      "University of Michigan",
    ],
    [
      "supply",
      "Certified Supply Chain Analyst",
      "ISCEA · Historical credential, 2019",
    ],
  ],
  Courses: [
    ["foundations", "Foundations of Project Management"],
    ["initiation", "Project Initiation"],
    ["planning", "Project Planning"],
    ["execution", "Project Execution"],
    ["agile", "Agile Project Management"],
  ].map(([id, title]) => [id, title, "Google · Coursera"]),
  Leadership: [
    ["president", "President", "Feb – Sep 2019"],
    ["secretary", "General Secretary", "Jan 2018 – Jan 2019"],
    ["member", "General Member", "Mar 2016 – Dec 2017"],
  ],
};
export const achievementImages = [
  {
    file: "stage.jpg",
    title: "Telenor Youth Forum",
    detail: "Bangladesh local round finalist · 2018",
    alt: "Iftekher presenting his pitch on stage",
  },
  {
    file: "crest.webp",
    title: "Telenor Youth Forum",
    detail: "One of 8 finalists from 1,400 applicants",
    alt: "Wooden Telenor Youth Forum finalist plaque",
  },
] as const;

export const tyfAchievement = {
  title: "Telenor Youth Forum 2018",
  recognition: "Bangladesh Local Round Finalist",
  rank: "Top 8 out of 1,400 applicants",
  summary: "I proposed using mobile network records to help rescue teams decide where to search first after a disaster, even when survivors could no longer call for help.",
  story: [
    {
      heading: "The Bangladesh round",
      text: "Telenor Group and the Nobel Peace Center created the Telenor Youth Forum to bring together young people using technology to solve social problems. Grameenphone organized the Bangladesh round. In 2018, I was selected as one of eight finalists from 1,400 applicants.",
    },
    {
      heading: "Finding survivors after a disaster",
      text: "Floods, cyclones and landslides can cut off entire communities in Bangladesh. When power fails and phone batteries run out, survivors may have no way to tell rescue teams where they are. Hours or even days can pass before help arrives.",
    },
    {
      heading: "My proposal",
      text: "I proposed mapping the last recorded connections between mobile phones and nearby cell towers. These records could give rescuers a rough idea of where phones were last active. Clusters on the map could help teams prioritize areas to search. The records could not confirm anyone’s current location or whether they needed help.",
    },
  ],
  lessons: [
    "How to turn a broad social problem into a specific proposal.",
    "How to pitch an idea and defend my reasoning in front of expert judges.",
    "Why responsible use of telecom data matters in disaster response.",
  ],
} as const;


