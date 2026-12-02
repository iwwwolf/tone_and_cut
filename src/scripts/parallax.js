import { $, reducedMotion } from "./dom.js";

const hero = $(".hero");
const desktop = matchMedia("(min-width: 641px)");
let frame = 0;
let visible = true;

function update() {
  frame = 0;
  const rect = hero.getBoundingClientRect();
  if (rect.bottom <= 0) return;
  const shift = Math.min(Math.max(-rect.top * 0.18, 0), rect.height * 0.11);
  hero.style.setProperty("--shift", shift.toFixed(2) + "px");
}

function schedule() {
  if (frame || !visible || reducedMotion.matches || !desktop.matches) return;
  frame = requestAnimationFrame(() => {
    update();
  });
}

function syncMotion() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  if (reducedMotion.matches || !desktop.matches) {
    hero.style.removeProperty("--shift");
  } else {
    schedule();
  }
}

if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  }).observe(hero);
}

window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule, { passive: true });
reducedMotion.addEventListener("change", syncMotion);
desktop.addEventListener("change", syncMotion);
syncMotion();
