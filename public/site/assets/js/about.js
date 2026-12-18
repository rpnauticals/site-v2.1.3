/* About-page motion — mirrors homepage stagger. Scoped by body.about. */
(function () {
  if (!document.body.classList.contains("about")) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const staggerRoots = document.querySelectorAll(".about-stagger");
  if (!staggerRoots.length || !("IntersectionObserver" in window)) return;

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
})();
