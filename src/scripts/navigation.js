import { $ } from "./dom.js";
const menu = $(".menu-toggle");
function toggleMenu(open) {
  $("#site-nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}
menu.addEventListener("click", () =>
  toggleMenu(menu.getAttribute("aria-expanded") === "false"),
);
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
