const items = document.querySelectorAll(".nav-links li");
const indicator = document.querySelector(".indicator");
const sections = document.querySelectorAll("section");
const header = document.querySelector("header");
const form = document.querySelector(".form");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modal-close");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

/* Indicador no menu */

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id = entry.target.id;

      const link = document.querySelector(`a[href="#${id}"]`);

      if (link) {
        setActiveItem(link.parentElement);
      }

      history.replaceState(null, "", `#${id}`);
    });
  },
  {
    threshold: 0.6,
  },
);

sections.forEach((section) => observer.observe(section));

function moveIndicator(element) {
  const left = element.offsetLeft;
  const width = element.offsetWidth;

  indicator.style.left = `${left + width / 2 - indicator.offsetWidth / 2}px`;
}

function setActiveItem(item) {
  document.querySelector(".nav-links li.active")?.classList.remove("active");

  item.classList.add("active");

  moveIndicator(item);
}

items.forEach((item) => {
  item.addEventListener("click", () => {
    setActiveItem(item);
  });
});

window.addEventListener("load", () => {
  moveIndicator(document.querySelector(".nav-links li.active"));
});

window.addEventListener("resize", () => {
  moveIndicator(document.querySelector(".nav-links li.active"));
});

/* --- Simulação de envio do formulário --- */

form.addEventListener("submit", (e) => {
  e.preventDefault();
  modal.classList.add("active");
});

modalClose.addEventListener("click", () => {
  modal.classList.remove("active");
  form.reset();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    form.reset();
  }
});

/* Menu responsivo */

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  navLinks.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (
    navLinks.classList.contains("open") &&
    !navLinks.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    navLinks.classList.remove("open");
  }
});

items.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});
