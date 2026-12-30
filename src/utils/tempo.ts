/** One beat in ms, from `--tempo` in `src/styles/base.css`, so scripts and styles keep the same time. */
export const beat = () =>
  60000 /
  (parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--tempo"),
  ) || 126);
