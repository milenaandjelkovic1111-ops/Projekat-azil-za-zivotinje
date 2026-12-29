
document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("heder");
  const navbar = document.getElementById("navigacija");

  const headerHeight = header.offsetHeight;

  window.addEventListener("scroll", function () {
      if (window.scrollY > headerHeight) {
          navbar.classList.add("navbar-fixed");
      } else {
          navbar.classList.remove("navbar-fixed");
      }
  });
});