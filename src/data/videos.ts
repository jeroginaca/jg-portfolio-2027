export type Video = {
  /** MP4 in `public/videos`, such as `/videos/1.mp4`. */
  src: string;
  /** Still shown instantly, before the video loads, such as `/videos/1-poster.jpg`. */
  poster: string;
  /** Describes the video for screen readers. */
  alt: string;
  /** Which part stays visible when the video is cropped to the panel: any CSS `object-position` value, such as `30% 50%` for a landscape clip. Defaults to the centre. */
  position?: string;
};

/** About page side panel feed, in order. After the last one the feed loops back to the first. */
export const videos: Video[] = [
  {
    src: "/videos/1.mp4",
    poster: "/videos/1-poster.jpg",
    alt: "Walking along a lake at sunrise",
  },
  {
    src: "/videos/2.mp4",
    poster: "/videos/2-poster.jpg",
    alt: "Playing guitar at home with a friend",
  },
  {
    src: "/videos/3.mp4",
    poster: "/videos/3-poster.jpg",
    alt: "Waterfall over granite rocks",
  },
  {
    src: "/videos/4.mp4",
    poster: "/videos/4-poster.jpg",
    alt: "Clear turquoise sea with the sun on the water",
  },
  {
    src: "/videos/5.mp4",
    poster: "/videos/5-poster.jpg",
    alt: "Drumming in a recording studio",
  },
  {
    src: "/videos/6.mp4",
    poster: "/videos/6-poster.jpg",
    alt: "Snowy forest opening up to the mountains",
  },
];
