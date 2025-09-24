const sidebar = document.getElementById("sidebar");
const menuIcon = document.getElementById("menu-icon");
const closeIcon = document.getElementById("close-icon");
const links = document.querySelectorAll("span");
const logo = document.getElementById("logo");
const anchor = document.querySelectorAll("a");
const header = document.getElementById("header");

let sidebarOpen = true;

const toggleSidebar = () => {
  sidebarOpen = !sidebarOpen;

  sidebar.classList.toggle("w-64", sidebarOpen);
  sidebar.classList.toggle("w-16", !sidebarOpen);
  sidebar.classList.toggle("p-6", sidebarOpen);
  sidebar.classList.toggle("p-3", !sidebarOpen);

  closeIcon.classList.toggle("hidden", !sidebarOpen);
  menuIcon.classList.toggle("hidden", sidebarOpen);

  logo.classList.toggle("hidden", !sidebarOpen);

  anchor.forEach((a) => a.classList.toggle("justify-center"), !sidebarOpen);
  anchor.forEach((a) => a.classList.toggle("gap-2"), !sidebarOpen);

  links.forEach((link) => link.classList.toggle("hidden"), !sidebarOpen);

  header.classList.toggle("justify-between", sidebarOpen);
  header.classList.toggle("justify-center", !sidebarOpen);
};

closeIcon.addEventListener("click", toggleSidebar);
menuIcon.addEventListener("click", toggleSidebar);
