import { reducedMotion } from "./dom.js";
// Both galleries use native scroll snapping, including touch and trackpad gestures.
export function slider(track, prev, next, onChange) {
  function positions() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const start = track.getBoundingClientRect().left;
    const points = Array.from(track.children, (item) =>
      Math.round(
        Math.min(
          maxScroll,
          item.getBoundingClientRect().left - start + track.scrollLeft,
        ),
      ),
    );
    return [...new Set(points)];
  }
  function update() {
    const points = positions();
    const end = points.at(-1) ?? 0;
    prev.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= end - 2;
    if (points.length) {
      const position = points.reduce((best, point) =>
        Math.abs(point - track.scrollLeft) < Math.abs(best - track.scrollLeft)
          ? point
          : best,
      );
      onChange(points.indexOf(position));
    }
  }
  function step(direction) {
    const points = positions();
    const target =
      direction > 0
        ? points.find((point) => point > track.scrollLeft + 2)
        : points.reverse().find((point) => point < track.scrollLeft - 2);
    if (target !== undefined)
      track.scrollTo({
        left: target,
        behavior: reducedMotion.matches ? "instant" : "smooth",
      });
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  return { update, step };
}

export function arrowKeys(event, carousel) {
  if (
    event.target.tagName === "VIDEO" ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  )
    return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    carousel.step(event.key === "ArrowLeft" ? -1 : 1);
  }
}
