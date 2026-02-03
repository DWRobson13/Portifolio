const hamburger = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul');

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");

  hamburger.textContent = menu.classList.contains("active") ? "✕" : "☰";
    document.querySelector("nav ul").style.visibility = "visible";
   
});
hamburger.addEventListener("click", () => {
  if (!menu.classList.contains("active")) {
    document.querySelector("nav ul").style.visibility = "hidden";
  }
});

