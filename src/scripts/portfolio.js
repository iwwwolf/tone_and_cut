import { $ } from "./dom.js";
import { slider, arrowKeys } from "./slider.js";
import { openGallery } from "./gallery.js";
import { works, masters, interiors } from "../data/content.js";
const workTrack = $("#work-track");
for (const button of workTrack.querySelectorAll("[data-work]")) {
  const work = works[Number(button.dataset.work)];
  const master = masters.find((master) => master.id === work.masterId);
  button.addEventListener("click", () =>
    openGallery(work.title, "Мастер · " + master.name, work.media, 0, master),
  );
}
const workSlider = slider(workTrack, $("#works-prev"), $("#works-next"), () => {
  const view = workTrack.getBoundingClientRect();
  const visible = Array.from(workTrack.children).filter((card) => {
    const rect = card.getBoundingClientRect();
    return rect.left >= view.left - 2 && rect.right <= view.right + 2;
  });
  const titles = visible
    .map((card) => card.querySelector(".work-title").textContent)
    .join(", ");
  if (titles) $("#work-status").textContent = "Видимые работы: " + titles;
});
workSlider.update();
workTrack.addEventListener("keydown", (event) => arrowKeys(event, workSlider));
for (const button of document.querySelectorAll("[data-interior]")) {
  button.addEventListener("click", () =>
    openGallery(
      "Внутри салона",
      "",
      interiors,
      Number(button.dataset.interior),
    ),
  );
}
