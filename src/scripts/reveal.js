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
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      observer.unobserve(target);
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
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });

  // Read layout before changing it; never hide something already on screen.
  const belowFold = targets.filter(target => target.getBoundingClientRect().top >= window.innerHeight);
  for (const target of belowFold) {
    observer.observe(target);
    target.setAttribute("data-reveal-pending", "");
  }

  // A keyboard user can focus an offscreen card before its reveal is triggered.
  document.addEventListener("focusin", event => {
    const target = event.target.closest("[data-reveal]");
    if (target) show(target);
  });

  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) return;
    observer.disconnect();
    for (const target of targets) show(target);
  });
}
