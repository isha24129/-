document.addEventListener("DOMContentLoaded", function () {
  const spButton = document.querySelector(".header_btn");
  const body = document.body;
  const headerNav = document.getElementById("header_nav");

  spButton.addEventListener("click", function () {
    body.classList.toggle("active");

    if (spButton.getAttribute("aria-expanded") === "false") {
      spButton.setAttribute("aria-expanded", "true");
      headerNav.setAttribute("aria-hidden", "false");
    } else {
      spButton.setAttribute("aria-expanded", "false");
      headerNav.setAttribute("aria-hidden", "true");
    }
  });
});
