import type { ImageMetadata } from "astro";
import lolaRod from "@/assets/images/project-lola-rod.jpg";
import portfolio from "@/assets/images/project-portfolio-card.png";
import realSereno from "@/assets/images/project-real-sereno.jpg";
import skiPatagonia from "@/assets/images/project-ski-patagonia-card.png";
import signalFestival from "@/assets/images/project-signal-festival-card.webp";
import tasteFestival from "@/assets/images/project-taste-festival-card.png";

export type Project = {
  title: string;
  /** Such as `Photography`. Optional. */
  category?: string;
  year?: string;
  /** One or two sentences, read by screen readers and shown in the overlay. Optional. */
  description?: string;
  /** Live site. Opens in a new tab. */
  url: string;
  /** Still image shown on the card and before the video loads. The card takes the image's aspect ratio. Without one the card is a plain placeholder with the title. */
  poster?: ImageMetadata;
  /** Short muted loop, such as `/videos/lola-rod.mp4` in `public/videos`. Plays on the card, which takes the video's aspect ratio. Optional. */
  video?: string;
};

/** Quiet line on the Playground, so visitors know what the projects are. Shared by the desktop page and the mobile feed. */
export const projectsNote = "Concepts and family projects";

/** Playground projects. The gallery repeats them to fill the grid; copies of a card never touch, and projects listed one after another are kept apart where the card shapes allow. The order shapes the layout: this one keeps the look-alikes, Ski Patagonia and Dante Ginaca, and Lola Rod and Real, sereno y delicioso, more than a card apart. */
export const projects: Project[] = [
  {
    title: "Lola Rod",
    category: "Photography",
    year: "2026",
    description:
      "Portfolio site for a photographer of movement and portraits. Timeless, quiet layouts that let the images lead.",
    url: "https://www.lolarod.com/",
    poster: lolaRod,
  },
  {
    title: "Dante Ginaca",
    url: "https://danteginaca.framer.website/",
    video: "/videos/dante-ginaca.mp4",
  },
  {
    title: "2025 Portfolio",
    url: "https://jeronimo-portfolio-astro.vercel.app/",
    poster: portfolio,
  },
  {
    title: "Signal Festival",
    url: "https://signal-festival.vercel.app/",
    poster: signalFestival,
  },
  {
    title: "Real, sereno y delicioso",
    category: "Restaurant",
    year: "2026",
    description:
      "Website and online ordering for a bowl restaurant. Warm, simple and built to get people from craving to order fast.",
    url: "https://gaias-garden.vercel.app/",
    poster: realSereno,
  },
  {
    title: "Ski Patagonia",
    url: "https://ski-patagonia.vercel.app/",
    poster: skiPatagonia,
  },
  {
    title: "Taste Festival",
    url: "https://taste-festival.vercel.app/",
    poster: tasteFestival,
  },
  {
    title: "Frame Festival",
    url: "https://frame-festival.vercel.app/",
    video: "/videos/frame-festival.mp4",
  },
];
