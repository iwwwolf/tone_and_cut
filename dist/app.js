import { bookingUrl, masters, works, prices, interiors } from "./content.js";

const $ = (selector) => document.querySelector(selector);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const masterById = new Map(masters.map(master => [master.id, master]));
const gallery = $("#gallery");
const booking = $("#booking");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function photo(src, description) {
  const img = element("img");
  img.src = src;
  img.alt = description;
  img.loading = "lazy";
  img.decoding = "async";
  return img;
}

function badge(count) {
  const node = element("span", "media-badge");
  node.setAttribute("aria-hidden", "true");
  node.innerHTML = '<svg class="icon"><use href="#frames"/></svg>';
  node.append(String(count));
  return node;
}

// Both galleries use native scroll snapping, including touch and trackpad gestures.
function slider(track, prev, next, onChange) {
  function positions() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const start = track.getBoundingClientRect().left;
    const points = Array.from(track.children, item =>
      Math.round(Math.min(maxScroll, item.getBoundingClientRect().left - start + track.scrollLeft))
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
        Math.abs(point - track.scrollLeft) < Math.abs(best - track.scrollLeft) ? point : best);
      onChange(points.indexOf(position));
    }
  }
  function step(direction) {
    const points = positions();
    const target = direction > 0
      ? points.find(point => point > track.scrollLeft + 2)
      : points.reverse().find(point => point < track.scrollLeft - 2);
    if (target !== undefined) track.scrollTo({ left: target, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  return { update, step };
}

function arrowKeys(event, carousel) {
  if (event.target.tagName === "VIDEO" || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    carousel.step(event.key === "ArrowLeft" ? -1 : 1);
  }
}

const mediaTrack = $("#media-track");
const mediaSlider = slider(mediaTrack, $("#media-prev"), $("#media-next"), index => {
  $("#media-count").textContent = (index + 1) + " / " + mediaTrack.children.length;
  const activeMedia = mediaTrack.children[index]?.firstElementChild;
  const height = activeMedia?.getBoundingClientRect().height;
  if (height) mediaTrack.style.setProperty("--media-height", height + "px");
  for (const video of mediaTrack.querySelectorAll("video")) {
    if (video.parentElement !== mediaTrack.children[index]) video.pause();
  }
});
gallery.addEventListener("keydown", event => arrowKeys(event, mediaSlider));
gallery.addEventListener("close", () => {
  mediaTrack.replaceChildren();
  mediaTrack.style.removeProperty("--media-height");
});

function openGallery(title, byline, media, index = 0, master) {
  $("#gallery-title").textContent = title;
  $("#gallery-byline").textContent = byline;
  const bookLink = $("#gallery-book");
  bookLink.hidden = !master;
  bookLink.dataset.book = master?.id || "";
  bookLink.textContent = master?.bookingName ? "Записаться к " + master.bookingName : "Записаться к мастеру";
  bookLink.setAttribute("aria-label", master ? "Записаться к мастеру: " + master.name : "Записаться к мастеру");
  configureBooking(bookLink);
  mediaTrack.style.removeProperty("--media-height");
  mediaTrack.replaceChildren(...media.map(item => {
    const frame = element("div", "media-frame");
    if (item.type === "video") {
      const video = element("video");
      video.src = item.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.addEventListener("loadedmetadata", () => mediaSlider.update());
      video.setAttribute("aria-label", item.alt);
      if (item.poster) video.poster = item.poster;
      if (item.captions) {
        const captions = element("track");
        Object.assign(captions, { kind: "captions", src: item.captions, srclang: "ru", label: "Русский" });
        video.append(captions);
      }
      frame.append(video);
    } else {
      const img = photo(item.src, item.alt);
      img.addEventListener("load", () => mediaSlider.update());
      frame.append(img);
    }
    return frame;
  }));
  gallery.showModal();
  mediaTrack.scrollTo({ left: mediaTrack.clientWidth * index, behavior: "instant" });
  mediaSlider.update();
}

const workTrack = $("#work-track");
for (const work of works) {
  const master = masterById.get(work.masterId);
  const button = element("button", "work-card");
  const image = work.media.find(item => item.type !== "video");
  const cover = element("span", "cover");
  cover.append(photo(work.cover || image?.src || work.media[0].poster, ""), badge(work.media.length));
  const byline = "Мастер · " + master.name;
  button.append(cover, element("span", "work-title", work.title), element("span", "work-by", byline));
  button.setAttribute("aria-label", "Открыть работу «" + work.title + "». " + byline + ". Кадров: " + work.media.length);
  button.addEventListener("click", () => openGallery(work.title, byline, work.media, 0, master));
  workTrack.append(button);
}
const workSlider = slider(workTrack, $("#works-prev"), $("#works-next"), () => {
  const view = workTrack.getBoundingClientRect();
  const visible = Array.from(workTrack.children).filter(card => {
    const rect = card.getBoundingClientRect();
    return rect.left >= view.left - 2 && rect.right <= view.right + 2;
  });
  const titles = visible.map(card => card.querySelector(".work-title").textContent).join(", ");
  if (titles) $("#work-status").textContent = "Видимые работы: " + titles;
});
workSlider.update();
workTrack.addEventListener("keydown", event => arrowKeys(event, workSlider));

for (const master of masters) {
  const card = element("article");
  const link = element("a", "text-link", "Записаться к мастеру");
  link.dataset.book = master.id;
  link.href = master.bookingUrl || bookingUrl || "#booking";
  link.target = master.bookingUrl || bookingUrl ? '_blank' : '';
  link.setAttribute("aria-label", "Записаться к мастеру: " + master.name);
  card.append(photo(master.photo, master.name), element("h3", "", master.name),
    element("p", "muted", master.role + " · Опыт " + master.experience), link);
  $("#team-grid").append(card);
}
interiors.forEach((item, index) => {
  const button = element("button");
  button.append(photo(item.src, item.alt));
  button.setAttribute("aria-label", "Увеличить фото: " + item.alt);
  button.addEventListener("click", () => openGallery("Внутри салона", "", interiors, index));
  $("#salon-grid").append(button);
});

function showPrices(category) {
  for (const button of $("#categories").children) {
    button.setAttribute("aria-pressed", String(button.textContent === category));
  }
  $("#service-list").replaceChildren(...prices[category].map(service => {
    const row = element("div", "service");
    const info = element("div");
    info.append(element("span", "", service.name), element("span", "duration", service.time));
    row.append(info, element("strong", "", service.price));
    return row;
  }));
}
for (const category of Object.keys(prices)) {
  const filter = element("button", "filter", category);
  filter.addEventListener("click", () => showPrices(category));
  $("#categories").append(filter);
}
showPrices(Object.keys(prices)[0]);

const menu = $(".menu-toggle");
function toggleMenu(open) {
  $("#site-nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}
menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") === "false"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
function configureBooking(link) {
  const master = masterById.get(link.dataset.book);
  const url = master?.bookingUrl || bookingUrl;
  link.href = url || "#booking";
  link.target = url && master ? "_blank" : "";
  link.rel = url ? "noopener" : "";
}
for (const link of document.querySelectorAll("[data-book]")) {
  configureBooking(link);
  link.addEventListener("click", event => {
    const master = masterById.get(link.dataset.book);
    if (master?.bookingUrl || bookingUrl) return;
    event.preventDefault();
    $("#booking-context").textContent = master ? "Ваш мастер — " + master.name : "";
    if (gallery.open) gallery.close();
    booking.showModal();
  });
}
$("#booking-prices").addEventListener("click", () => booking.close());
for (const dialog of [gallery, booking]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

const hero = $(".hero");
let frame = 0;
function parallax() {
  if (frame || reducedMotion.matches) return;
  frame = requestAnimationFrame(() => {
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0) hero.style.setProperty("--shift", Math.min(Math.max(-rect.top * .08, 0), rect.height * .05) + "px");
    frame = 0;
  });
}
window.addEventListener("scroll", parallax, { passive: true });
reducedMotion.addEventListener("change", parallax);
parallax();
