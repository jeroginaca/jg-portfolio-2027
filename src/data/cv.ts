export type CvEntry = {
  /** Bold first line, such as a role, project or school. */
  title: string;
  /** Makes the title a link, such as a film on YouTube. Opens in a new tab. */
  href?: string;
  /** Regular-weight line below the title, such as the company or course. */
  detail?: string;
  /** Dates and place, in the lighter text style. */
  meta?: string;
  /** Smaller, lighter notes below the entry. */
  bullets?: string[];
};

export type CvLink = {
  label: string;
  href: string;
  /** Opens in a new tab. */
  external?: boolean;
  /** Downloads the file instead of opening it. */
  download?: boolean;
};

export type CvSection = {
  /** Label in the left column. */
  label: string;
  /** Entries listed beside the label. */
  entries?: CvEntry[];
  /** A single line of text instead of entries, such as languages. */
  text?: string;
  /** Short items instead of entries, such as tools or languages: shown as a bulleted list. */
  items?: string[];
  /** Links on one line, such as contact details. */
  links?: CvLink[];
};

/** About page CV, top to bottom. A divider separates each section from the next. */
export const cv: CvSection[] = [
  {
    label: "Experience",
    entries: [
      {
        title: "Web and AI Ops Engineer",
        detail: "Affinity (CRM for private capital)",
        meta: "Mar 2026 – Present · Barcelona, hybrid",
        bullets: [
          "Own affinity.co end-to-end, and rebuilt the whole site in 46 working days.",
          "Build and run the marketing team's AI agents: 8+ on a schedule, with a shared log so mistakes don't repeat.",
          "Automated leadership's weekly traffic report: a doc, a Slack post and slides, every Monday.",
          "Set up A/B testing and lead tracking, so sales sees where each lead comes from.",
          "Keep the site fast and easy to find, on Google and in AI answers.",
        ],
      },
      {
        title: "Web UI Developer",
        detail: "Globant",
        meta: "Feb 2023 – Mar 2026 · Barcelona, remote",
        bullets: [
          "Built the HTML emails for the daily campaigns of McDonald's Spain, my main client.",
          "Built web interfaces for other client projects with Shopify, WordPress and Next.js.",
          "Automated email campaigns and created animated display banners.",
        ],
      },
      {
        title: "Web Developer",
        detail: "Freelance",
        meta: "Aug 2020 – Feb 2023 · Remote",
        bullets: [
          "Designed and built websites for clients using Shopify, Format and Wix.",
        ],
      },
    ],
  },
  {
    label: "Film & motion",
    entries: [
      {
        title: "Project Director",
        detail: "Go Relax Productions (self-employed)",
        meta: "Jun 2020 – Sep 2022 · Barcelona",
      },
      {
        title: "Manijas de la Nieve 2",
        href: "https://www.youtube.com/watch?v=7rPTIul3WyM",
        meta: "Oct 2021 – Jul 2022",
        bullets: [
          "Director, editor, animation, illustration, sound and original music. Filmed in Real del Pehuenche, Mendoza.",
        ],
      },
      {
        title: "Manijas de la Nieve",
        href: "https://www.youtube.com/watch?v=y1bVDOhbrrc",
        meta: "Jun 2020 – Jun 2021",
        bullets: [
          "Director, editor, animation, illustration and sound. A fully independent 37-minute film about the mountains of Villa La Angostura, Patagonia.",
        ],
      },
      {
        title: "Highline documentary “Caminando el Eclipse”",
        href: "https://www.youtube.com/watch?v=1r_2PaWOJW8",
        meta: "Jan – Feb 2021",
        bullets: [
          "Director, editor and original music. A short film on highlining in Patagonia during the December 2020 solar eclipse.",
        ],
      },
    ],
  },
  {
    label: "Education",
    entries: [
      {
        title: "Flux Academy",
        detail: "Web Design with Figma and Webflow",
        meta: "2024 – Jun 2026",
      },
      {
        title: "4Geeks Academy España",
        detail: "Full Stack Developer, Python and SQL",
        meta: "Sep 2022 – Jan 2023",
      },
    ],
  },
  {
    label: "Tools",
    items: [
      "Webflow",
      "Figma",
      "JavaScript",
      "Next.js",
      "Shopify",
      "WordPress",
      "Google Analytics",
      "Technical SEO",
      "Adobe Premiere Pro",
      "Claude Code and other AI tools",
    ],
  },
  {
    label: "Languages",
    items: ["Spanish (native)", "English (near-native)"],
  },
  {
    label: "Contact",
    links: [
      { label: "jeroginaca@gmail.com", href: "mailto:jeroginaca@gmail.com" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/jeronimoginaca",
        external: true,
      },
      { label: "Download CV (PDF)", href: "/JeronimoGinaca_CV.pdf", download: true },
    ],
  },
];
