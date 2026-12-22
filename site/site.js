const menu = document.querySelector(".menu");
const toggle = document.querySelector(".toggle");
const group = document.querySelector(".group");
const header = document.querySelector("header");

function expanded(button) {
  return button.getAttribute("aria-expanded") === "true";
}

function closeMenus() {
  menu.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  if (expanded(menu)) closeMenus();
  else menu.setAttribute("aria-expanded", "true");
});

toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", String(!expanded(toggle)));
});

function dismiss(event) {
  if (!header.contains(event.target)) closeMenus();
  else if (!group.contains(event.target) && (event.type === "click" || !expanded(menu))) toggle.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", dismiss);
document.addEventListener("focusin", dismiss);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (expanded(toggle)) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  } else if (expanded(menu)) {
    closeMenus();
    menu.focus();
  }
});
matchMedia("(max-width: 980px)").addEventListener("change", closeMenus);

const portrait = document.querySelector(".portrait");
if (portrait) {
  const slides = [...portrait.querySelectorAll("img")];
  let index = 0;
  function move(direction) {
    index = (index + direction + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("selected", i === index);
      slide.setAttribute("aria-hidden", String(i !== index));
    });
  }
  portrait.querySelectorAll("button").forEach((button, i) => {
    button.addEventListener("click", () => move(i ? 1 : -1));
  });
  let start;
  portrait.addEventListener("touchstart", event => {
    start = event.touches[0];
  }, {passive:true});
  portrait.addEventListener("touchend", event => {
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      move(dx < 0 ? 1 : -1);
    }
  });
}

const photos = document.querySelectorAll(".photos img");
document.querySelectorAll(".guide details").forEach((step, index) => {
  step.addEventListener("toggle", () => {
    if (step.open) photos.forEach((img, i) => img.classList.toggle("selected", i === index));
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".split,.detail").forEach(section => observer.observe(section));
}
