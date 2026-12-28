/** Fraction of the width a drag has to cover to turn the page. */
const DISTANCE = 0.15;
/** Flick speed, in px per ms, that turns the page however short the drag. */
const SPEED = 0.3;
/** Movement, in px, before a touch counts as a drag either way. */
const SLOP = 8;

/**
 * One page per swipe on a horizontal scroll-snap carousel. Touch drags follow
 * the finger, then settle on the next or previous page, never further, however
 * hard the flick. Vertical drags and wheel or keyboard scrolling stay native.
 * Used by FeedMobile and AboutContent.
 */
export function swipeOnePage(carousel: HTMLElement): void {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Native panning stays vertical only. Slides that scroll on their own are
  // scroll containers, which stop touch-action from reaching them through the
  // carousel, so each gets it too.
  carousel.style.touchAction = "pan-y";
  [...carousel.children].forEach((slide) => {
    (slide as HTMLElement).style.touchAction = "pan-y";
  });

  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTime = 0;
  let page = 0;
  let axis: "x" | "y" | null = null;

  const width = () => carousel.clientWidth || 1;
  const pages = () => Math.max(1, Math.round(carousel.scrollWidth / width()));

  const release = () => {
    carousel.style.scrollSnapType = "";
  };

  carousel.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length > 1) return;
      const touch = event.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startLeft = carousel.scrollLeft;
      startTime = event.timeStamp;
      page = Math.round(startLeft / width());
      axis = null;
    },
    { passive: true },
  );

  carousel.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length > 1 || axis === "y") return;
      // Once sideways, the browser mustn't pan or fling on its own.
      if (axis === "x" && event.cancelable) event.preventDefault();
      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (!axis) {
        if (Math.hypot(dx, dy) < SLOP) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (axis === "y") return;
        if (event.cancelable) event.preventDefault();
        // Snapping would pull the page back while the finger holds it.
        carousel.style.scrollSnapType = "none";
      }
      const max = (pages() - 1) * width();
      carousel.scrollLeft = Math.min(max, Math.max(0, startLeft - dx));
    },
    { passive: false },
  );

  const end = (event: TouchEvent) => {
    if (axis !== "x") return;
    axis = null;
    const touch = event.changedTouches[0];
    const dx = touch ? touch.clientX - startX : 0;
    const speed = dx / Math.max(1, event.timeStamp - startTime);
    let next = page;
    if (dx < -width() * DISTANCE || speed < -SPEED) next = page + 1;
    else if (dx > width() * DISTANCE || speed > SPEED) next = page - 1;
    next = Math.min(pages() - 1, Math.max(0, next));
    carousel.scrollTo({
      left: next * width(),
      behavior: reduced.matches ? "auto" : "smooth",
    });
    // Snapping comes back once the page has landed.
    let fallback = 0;
    const done = () => {
      clearTimeout(fallback);
      carousel.removeEventListener("scrollend", done);
      release();
    };
    carousel.addEventListener("scrollend", done);
    fallback = window.setTimeout(done, 700);
  };
  carousel.addEventListener("touchend", end);
  carousel.addEventListener("touchcancel", end);
}
