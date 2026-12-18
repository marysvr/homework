(function () {
  const header = document.querySelector(".header");
  if (!header) return;

  const SCROLL_THRESHOLD = 10;

  const toggleShadow = () => {
    header.classList.toggle("header--fixed", window.scrollY > SCROLL_THRESHOLD);
  };

  toggleShadow();

  window.addEventListener("scroll", toggleShadow, { passive: true });
})();
