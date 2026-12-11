/* Homepage-only motion: parallax + enhanced reveals. Scoped by body.home. */
(function () {
  if (!document.body.classList.contains("home")) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Parallax media layers
  const layers = [...document.querySelectorAll("[data-home-parallax]")];
  if (!reduce && layers.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        const progress = (vh - rect.top) / (vh + rect.height);
        const shift = (progress - 0.5) * 48;
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.08)`;
      });
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  // Stagger children when .home-stagger enters view
  const staggerRoots = document.querySelectorAll(".home-stagger");
  if (staggerRoots.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-on");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.18 }
    );
    staggerRoots.forEach((el) => io.observe(el));
  }
})();
