import { $ } from "./dom.js";
import { masters, bookingUrl } from "../data/content.js";
const masterById = new Map(masters.map((master) => [master.id, master]));
const gallery = $("#gallery");
const booking = $("#booking");
export function configureBooking(link) {
  const master = masterById.get(link.dataset.book);
  const url = master?.bookingUrl || bookingUrl;
  link.href = url || "#booking";
  link.target = url && master ? "_blank" : "";
  link.rel = url ? "noopener" : "";
}
for (const link of document.querySelectorAll("[data-book]")) {
  configureBooking(link);
  link.addEventListener("click", (event) => {
    const master = masterById.get(link.dataset.book);
    if (master?.bookingUrl || bookingUrl) return;
    event.preventDefault();
    $("#booking-context").textContent = master
      ? "Ваш мастер — " + master.name
      : "";
    if (gallery.open) gallery.close();
    booking.showModal();
  });
}
$("#booking-prices").addEventListener("click", () => booking.close());
for (const dialog of [gallery, booking]) {
  dialog
    .querySelector("[data-close]")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
}
