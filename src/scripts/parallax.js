import { $, reducedMotion } from "./dom.js";
const hero = $(".hero");
let frame = 0;
function parallax() {
  if (frame || reducedMotion.matches) return;
  frame = requestAnimationFrame(() => {
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0)
      hero.style.setProperty(
        "--shift",
        Math.min(Math.max(-rect.top * 0.08, 0), rect.height * 0.05) + "px",
      );
    frame = 0;
  });
}
window.addEventListener("scroll", parallax, { passive: true });
reducedMotion.addEventListener("change", parallax);
parallax();
