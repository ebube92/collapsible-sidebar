const sidebar = document.getElementById("sidebar");
const menuIcon = document.getElementById("menu-icon");
const closeIcon = document.getElementById("close-icon");
const links = document.querySelectorAll("span");
const logo = document.getElementById("logo");
const anchor = document.querySelectorAll("a");
const header = document.getElementById("header");

let sidebarOpen = true;

const closeSidebar = () => {
  sidebarOpen = !sidebarOpen;
  closeIcon.classList.add("hidden");
  menuIcon.classList.remove("hidden");
  sidebar.classList.add("w-16");
  sidebar.classList.remove("w-64");
  sidebar.classList.remove("p-6");
  sidebar.classList.add("p-3");
  logo.classList.add("hidden");
  anchor.forEach((a) => a.classList.add("justify-center"));
  anchor.forEach((a) => a.classList.remove("gap-2"));
  links.forEach((link) => link.classList.add("hidden"));
  header.classList.remove("justify-between");
  header.classList.add("justify-center");
};

const openSidebar = () => {
  sidebarOpen = !sidebarOpen;
  closeIcon.classList.remove("hidden");
  menuIcon.classList.add("hidden");
  sidebar.classList.remove("w-16");
  sidebar.classList.add("w-64");
  sidebar.classList.add("p-6");
  sidebar.classList.remove("p-3");
  logo.classList.remove("hidden");
  anchor.forEach((a) => a.classList.remove("justify-center"));
  anchor.forEach((a) => a.classList.add("gap-2"));
  links.forEach((link) => link.classList.remove("hidden"));
  header.classList.add("justify-between");
  header.classList.remove("justify-center");
};

closeIcon.addEventListener("click", closeSidebar);
menuIcon.addEventListener("click", openSidebar);
