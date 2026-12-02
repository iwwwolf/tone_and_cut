import { $, element, photo } from "./dom.js";
import { slider, arrowKeys } from "./slider.js";
import { configureBooking } from "./booking.js";
import { asset } from "../lib/asset.js";
const gallery = $("#gallery");
const mediaTrack = $("#media-track");
const mediaSlider = slider(
  mediaTrack,
  $("#media-prev"),
  $("#media-next"),
  (index) => {
    $("#media-count").textContent =
      index + 1 + " / " + mediaTrack.children.length;
    const activeMedia = mediaTrack.children[index]?.firstElementChild;
    const height = activeMedia?.getBoundingClientRect().height;
    if (height) mediaTrack.style.setProperty("--media-height", height + "px");
    for (const video of mediaTrack.querySelectorAll("video")) {
      if (video.parentElement !== mediaTrack.children[index]) video.pause();
    }
  },
);
gallery.addEventListener("keydown", (event) => arrowKeys(event, mediaSlider));
gallery.addEventListener("close", () => {
  mediaTrack.replaceChildren();
  mediaTrack.style.removeProperty("--media-height");
});

export function openGallery(title, byline, media, index = 0, master) {
  $("#gallery-title").textContent = title;
  $("#gallery-byline").textContent = byline;
  const bookLink = $("#gallery-book");
  bookLink.hidden = !master;
  bookLink.dataset.book = master?.id || "";
  bookLink.textContent = master?.bookingName
    ? "Записаться к " + master.bookingName
    : "Записаться к мастеру";
  bookLink.setAttribute(
    "aria-label",
    master ? "Записаться к мастеру: " + master.name : "Записаться к мастеру",
  );
  configureBooking(bookLink);
  mediaTrack.style.removeProperty("--media-height");
  mediaTrack.replaceChildren(
    ...media.map((item) => {
      const frame = element("div", "media-frame");
      if (item.type === "video") {
        const video = element("video");
        video.src = asset(item.src);
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.addEventListener("loadedmetadata", () => mediaSlider.update());
        video.setAttribute("aria-label", item.alt);
        if (item.poster) video.poster = asset(item.poster);
        if (item.captions) {
          const captions = element("track");
          Object.assign(captions, {
            kind: "captions",
            src: asset(item.captions),
            srclang: "ru",
            label: "Русский",
          });
          video.append(captions);
        }
        frame.append(video);
      } else {
        const img = photo(item.src, item.alt);
        img.addEventListener("load", () => mediaSlider.update());
        frame.append(img);
      }
      return frame;
    }),
  );
  gallery.showModal();
  mediaTrack.scrollTo({
    left: mediaTrack.clientWidth * index,
    behavior: "instant",
  });
  mediaSlider.update();
}
