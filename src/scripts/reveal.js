import { reducedMotion } from "./dom.js";

const targets = [...document.querySelectorAll("[data-reveal]")];
const mobile = matchMedia("(max-width: 640px)");

// The HTML stays visible without JavaScript or animation support.
if (!reducedMotion.matches && "IntersectionObserver" in window && "animate" in Element.prototype) {
  const animations = new Map();

  function show(target) {
    target.removeAttribute("data-reveal-pending");
    animations.get(target)?.cancel();
    animations.delete(target);
    observer.unobserve(target);
    slashObserver.unobserve(target);
  }

  function reveal(entries, currentObserver) {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      currentObserver.unobserve(target);
      if (!target.hasAttribute("data-reveal-pending")) continue;
      target.removeAttribute("data-reveal-pending");
      if (reducedMotion.matches || target.contains(document.activeElement)) continue;

      const slash = target.dataset.reveal === "slash";
      const group = target.parentElement.hasAttribute("data-reveal-group");
      const index = group ? [...target.parentElement.children].indexOf(target) : 0;
      const distance = mobile.matches ? 8 : 16;
      const animation = target.animate(slash ? [
        { opacity: 0, transform: "skewX(-20deg) scaleY(0)" },
        { opacity: 0.7, transform: "skewX(-20deg) scaleY(1)" },
      ] : [
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ], {
        duration: slash ? 750 : mobile.matches ? 380 : 560,
        delay: slash || mobile.matches ? 0 : Math.min(index, 2) * 70,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      animations.set(target, animation);
      animation.onfinish = () => {
        animations.delete(target);
        animation.cancel();
      };
    }
  }

  const observer = new IntersectionObserver(entries => reveal(entries, observer), {
    rootMargin: "0px 0px -6% 0px", threshold: 0,
  });

  // Decorative slashes draw only once fully inside the upper 70% of the screen.
  // Use pixels: percentage root margins are based on viewport width, not height.
  function createSlashObserver() {
    return new IntersectionObserver(entries => {
      reveal(entries.filter(entry => entry.intersectionRatio >= 0.99), slashObserver);
    }, {
      rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.3)}px 0px`,
      threshold: 1,
    });
  }
  let slashObserver = createSlashObserver();
  let observingSlashes = false;

  function observeSlashes() {
    if (reducedMotion.matches) return;
    observingSlashes = true;
    for (const target of targets) {
      if (target.dataset.reveal === "slash" && target.hasAttribute("data-reveal-pending")) {
        slashObserver.observe(target);
      }
    }
  }

  // Content already on screen stays visible; slashes wait even when visible on load.
  const pending = targets.filter(target => {
    const rect = target.getBoundingClientRect();
    return target.dataset.reveal === "slash" ? rect.bottom > 0 : rect.top >= window.innerHeight;
  });
  for (const target of pending) {
    if (target.dataset.reveal !== "slash") observer.observe(target);
    target.setAttribute("data-reveal-pending", "");
  }

  // Let the first slash wait for scrolling, including on tall screens.
  if (window.scrollY > 0) observeSlashes();
  else window.addEventListener("scroll", observeSlashes, { once: true, passive: true });

  window.addEventListener("resize", () => {
    slashObserver.disconnect();
    slashObserver = createSlashObserver();
    if (observingSlashes) observeSlashes();
  });

  // A keyboard user can focus an offscreen card before its reveal is triggered.
  document.addEventListener("focusin", event => {
    const target = event.target.closest("[data-reveal]");
    if (target) show(target);
  });

  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) return;
    observer.disconnect();
    slashObserver.disconnect();
    for (const target of targets) show(target);
  });
}
