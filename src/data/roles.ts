import type { ImageMetadata } from "astro";
import roleWebAiOps from "@/assets/images/role-web-ai-ops.png";
import roleWebUiDesigner from "@/assets/images/role-web-ui-designer.png";
import { cv } from "@/data/cv";

export type Role = {
  /** Page address under `/roles/`, such as `web-ai-ops-engineer`. */
  slug: string;
  /** Small line above the title on the home page, such as `Currently working as`. */
  label: string;
  title: string;
  start: string;
  end: string;
  /** Background on the home page. Morphs into the role page's video or first image. */
  image: ImageMetadata;
  /** Tint over the image, as a CSS color such as `var(--plum-900)`. Also the role page's background behind its images. */
  tint: string;
  /** Tint strength, from 0 to 100. */
  tintOpacity: number;
  /** Company site, opened by "See more". */
  href?: string;
  /** Set to `false` for no role page: clicking the role on the home page then does nothing, and only "See more" opens `href`. */
  detail?: boolean;
  /** Company name on the role page. */
  company?: string;
  /** What the company does, in the lighter text style under its name. */
  sector?: string;
  /** What the role involved, one line each, from the CV. */
  points?: string[];
  /** Muted loop filling the role page's main panel, such as `/videos/affinity-website.mp4` in `public/videos`. Replaces the image grid. */
  video?: string;
  /** Images for the role page's grid after the background image, which always comes first. Tiles without an image show as numbered placeholders. */
  gallery?: { src: ImageMetadata; alt?: string }[];
};

const experience =
  cv.find((section) => section.label === "Experience")?.entries ?? [];
const bullets = (company: string) =>
  experience.find((entry) => entry.detail?.startsWith(company))?.bullets;

/** Roles on the home page wheel, current first. Each gets a page at `/roles/<slug>` unless `detail` is `false`. */
export const roles: Role[] = [
  {
    slug: "web-ai-ops-engineer",
    label: "Currently working as",
    title: "Web & AI Ops Engineer",
    start: "2026",
    end: "Present",
    image: roleWebAiOps,
    tint: "var(--plum-900)",
    tintOpacity: 57,
    href: "https://www.affinity.co",
    company: "Affinity",
    sector: "CRM for private capital",
    points: bullets("Affinity"),
    video: "/videos/affinity-website.mp4",
  },
  {
    slug: "web-ui-developer",
    label: "Previously worked as",
    title: "Web UI Developer",
    start: "2023",
    end: "2026",
    image: roleWebUiDesigner,
    tint: "var(--moss-900)",
    tintOpacity: 63,
    href: "https://www.globant.com/es/gut-network",
    detail: false,
    company: "Globant",
    points: bullets("Globant"),
  },
];
