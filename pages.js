var menuToggle = document.querySelector(".mobile-nav-toggle");
var navLinks = document.getElementById("page-nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    }
  });
}
