import { $ } from "./dom.js";
for (const button of $("#categories").children) {
  button.addEventListener("click", () => {
    for (const filter of $("#categories").children)
      filter.setAttribute("aria-pressed", String(filter === button));
    for (const panel of document.querySelectorAll("[data-price-panel]"))
      panel.hidden = panel.dataset.pricePanel !== button.dataset.category;
  });
}
