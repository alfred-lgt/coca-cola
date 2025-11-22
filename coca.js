const header = document.querySelector(".main1 header");
const nav = document.querySelector(".main1 header nav");
const menuic = document.querySelector(".menuic");
const xicon = document.querySelector(".xicon");

// Changement couleur au scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("scrolled");
    nav.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
    nav.classList.remove("scrolled");
  }
});

// Toggle menu
menuic.onclick = function () {
  nav.classList.toggle("active");
  if (nav.classList.contains("active")) {
    nav.classList.remove("scrolled");
  }
};
xicon.onclick = function () {
  nav.classList.remove("active");
};

const container = document.querySelector(".contpresent");
const indicators = document.querySelectorAll(".indicator1 span");
const sections = document.querySelectorAll(".expm");
let currentIndex = 0;

container.addEventListener("scroll", () => {
  let index = Math.round(container.scrollLeft / container.clientWidth);
  indicators.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
  currentIndex = index;
});

// Ajout navigation en cliquant sur les points
indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    container.scrollTo({
      left: i * container.clientWidth,
      behavior: "smooth",
    });
    currentIndex = i;
  });
});

setInterval(() => {
  currentIndex++;
  if (currentIndex >= sections.length) currentIndex = 0;
  container.scrollTo({
    left: currentIndex * container.clientWidth,
    behavior: "smooth",
  });
  indicators.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}, 5000);
