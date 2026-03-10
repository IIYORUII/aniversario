function showPage(id) {
  const home = document.getElementById("home");
  const pages = document.querySelectorAll(".page");
  const target = document.getElementById(id);

  home.style.display = "none";

  pages.forEach((page) => {
    page.style.display = "none";
  });

  if (target) {
    target.style.display = "flex";
    window.scrollTo(0, 0);
  }
}

function goHome() {
  const home = document.getElementById("home");
  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.style.display = "none";
  });

  home.style.display = "flex";
  window.scrollTo(0, 0);
}