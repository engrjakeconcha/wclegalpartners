const announcement = document.querySelector(".announcement");

if (announcement.animate && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  announcement.animate(
    [
      { opacity: 0.55, transform: "translateY(0.45rem)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 650, easing: "ease-out" },
  );
}
