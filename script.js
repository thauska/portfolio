"use strict";
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav-links");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}));
const filters = [...document.querySelectorAll(".filter")];
const projects = [...document.querySelectorAll(".project")];
filters.forEach(button => button.addEventListener("click", () => {
  const category = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  let visible = 0;
  projects.forEach(project => {
    project.hidden = category !== "todos" && project.dataset.category !== category;
    if (!project.hidden) visible++;
  });
  document.querySelector("#filter-status").textContent = visible + " projetos exibidos.";
}));
document.querySelector("#year").textContent = new Date().getFullYear();

/* Reprograma: accessible native dialog, keyboard and gesture navigation. */
const rpItems = Array.from(document.querySelectorAll(".rp-evidence"));
const rpDialog = document.querySelector("#rp-lightbox");
if (rpDialog && rpItems.length) {
  let rpIndex = 0, rpOrigin = null, rpTouchX = null;
  const rpImg = document.getElementById("rp-lightbox-img");
  function rpShow(index) {
    rpIndex = (index + rpItems.length) % rpItems.length;
    const item = rpItems[rpIndex];
    rpImg.src = item.dataset.rpSrc;
    rpImg.alt = item.querySelector("img").alt;
    document.getElementById("rp-lightbox-title").textContent = item.dataset.rpTitle;
    document.getElementById("rp-lightbox-desc").textContent = item.dataset.rpDesc;
    rpDialog.querySelector(".rp-count").textContent = (rpIndex + 1) + " de " + rpItems.length;
  }
  rpItems.forEach((item, index) => item.addEventListener("click", () => {
    rpOrigin = item;
    rpShow(index);
    rpDialog.showModal();
    rpDialog.querySelector(".rp-close").focus();
  }));
  rpDialog.querySelector(".rp-close").addEventListener("click", () => rpDialog.close());
  rpDialog.querySelector(".rp-prev").addEventListener("click", () => rpShow(rpIndex - 1));
  rpDialog.querySelector(".rp-next").addEventListener("click", () => rpShow(rpIndex + 1));
  rpDialog.addEventListener("close", () => rpOrigin?.focus());
  rpDialog.addEventListener("click", (event) => { if (event.target === rpDialog) rpDialog.close(); });
  rpDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); rpShow(rpIndex - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); rpShow(rpIndex + 1); }
  });
  rpImg.addEventListener("touchstart", (event) => { rpTouchX = event.changedTouches[0].clientX; }, { passive:true });
  rpImg.addEventListener("touchend", (event) => {
    if (rpTouchX === null) return;
    const delta = event.changedTouches[0].clientX - rpTouchX;
    if (Math.abs(delta) > 45) rpShow(rpIndex + (delta < 0 ? 1 : -1));
    rpTouchX = null;
  }, { passive:true });
}
