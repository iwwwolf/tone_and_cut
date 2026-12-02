import { asset } from "../lib/asset.js";

export const $ = (selector) => document.querySelector(selector);
export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function photo(src, description) {
  const img = element("img");
  img.src = asset(src);
  img.alt = description;
  img.loading = "lazy";
  img.decoding = "async";
  return img;
}
