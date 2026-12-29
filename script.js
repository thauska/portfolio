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
