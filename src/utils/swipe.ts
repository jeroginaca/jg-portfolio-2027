/** Fraction of the width a drag has to cover to turn the page. */
const DISTANCE = 0.15;
/** Flick speed, in px per ms, that turns the page however short the drag. */
const SPEED = 0.3;
/** Movement, in px, before a touch counts as a drag either way. */
const SLOP = 8;

/** Nearest ancestor of `from`, up to `stop`, that scrolls its own content vertically. */
function innerScroller(from: Element | null, stop: HTMLElement) {
  for (let el = from; el && el !== stop; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1) continue;
    const { overflowY } = getComputedStyle(el);
    if (overflowY === "auto" || overflowY === "scroll") return el as HTMLElement;
  }
  return null;
}

/**
 * One panel per vertical swipe on a vertical scroll-snap feed, even from a
 * slide that scrolls its own content: once that slide is at its bottom (or
 * top), the next swipe the same way moves the feed instead of bouncing the
 * slide. Swipes anywhere else stay native. Used by FeedMobile.
 */
export function swipeThroughPanels(feed: HTMLElement): void {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let startX = 0;
  let startY = 0;
  let startTop = 0;
  let startTime = 0;
  // Which way the slide under the finger lets the feed take over.
  let edge: { up: boolean; down: boolean } | null = null;
  let axis: "x" | "y" | "native" | null = null;

  const panels = () => [...feed.children] as HTMLElement[];
  const panelAt = (top: number) =>
    panels().reduce((best, panel) =>
      Math.abs(panel.offsetTop - top) < Math.abs(best.offsetTop - top)
        ? panel
        : best,
    );

  feed.addEventListener(
    "touchstart",
    (event) => {
      axis = null;
      edge = null;
      if (event.touches.length > 1) return;
      const scroller = innerScroller(event.target as Element, feed);
      if (!scroller) return;
      const max = scroller.scrollHeight - scroller.clientHeight;
      edge = {
        // Finger moving up: on to the next panel, from the slide's bottom.
        up: scroller.scrollTop >= max - 2,
        // Finger moving down: back to the previous panel, from its top.
        down: scroller.scrollTop <= 2,
      };
      const touch = event.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTop = feed.scrollTop;
      startTime = event.timeStamp;
    },
    { passive: true },
  );

  feed.addEventListener(
    "touchmove",
    (event) => {
      if (!edge || event.touches.length > 1) return;
      if (axis === "x" || axis === "native") return;
      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (!axis) {
        if (Math.hypot(dx, dy) < SLOP) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          axis = "x";
          return;
        }
        const ours = dy < 0 ? edge.up : edge.down;
        if (!ours || !event.cancelable) {
          axis = "native";
          return;
        }
        axis = "y";
        feed.style.scrollSnapType = "none";
      }
      if (event.cancelable) event.preventDefault();
      feed.scrollTop = startTop - dy;
    },
    { passive: false },
  );

  const end = (event: TouchEvent) => {
    if (axis !== "y") return;
    axis = null;
    const touch = event.changedTouches[0];
    const dy = touch ? touch.clientY - startY : 0;
    const speed = dy / Math.max(1, event.timeStamp - startTime);
    const list = panels();
    const from = list.indexOf(panelAt(startTop));
    let next = from;
    if (dy < -feed.clientHeight * DISTANCE || speed < -SPEED) next = from + 1;
    else if (dy > feed.clientHeight * DISTANCE || speed > SPEED) next = from - 1;
    next = Math.min(list.length - 1, Math.max(0, next));
    feed.scrollTo({
      top: list[next].offsetTop,
      behavior: reduced.matches ? "auto" : "smooth",
    });
    let fallback = 0;
    const done = () => {
      clearTimeout(fallback);
      feed.removeEventListener("scrollend", done);
      feed.style.scrollSnapType = "";
    };
    feed.addEventListener("scrollend", done);
    fallback = window.setTimeout(done, 700);
  };
  feed.addEventListener("touchend", end);
  feed.addEventListener("touchcancel", end);
}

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
