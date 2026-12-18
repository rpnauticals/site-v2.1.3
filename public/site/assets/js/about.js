/* About-page motion — editorial reveals + light parallax. Scoped to body.about. */
(function () {
  if (!document.body.classList.contains("about")) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Stagger children
  var staggerRoots = document.querySelectorAll(".about-stagger");
  if (staggerRoots.length && "IntersectionObserver" in window) {
    var staggerIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-on");
          staggerIO.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    staggerRoots.forEach(function (el) {
      staggerIO.observe(el);
    });
  }

  // Image reveal scale-in
  var reveals = document.querySelectorAll(".ed-img-reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var imgIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          imgIO.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    reveals.forEach(function (el) {
      imgIO.observe(el);
    });
  }

  if (reduce) return;

  // Soft parallax on marked media
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-about-parallax]"));
  if (!layers.length) return;

  var ticking = false;
  var update = function () {
    var vh = window.innerHeight;
    layers.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var rect = parent.getBoundingClientRect();
      var progress = (vh - rect.top) / (vh + rect.height);
      var shift = (progress - 0.5) * 36;
      el.style.transform = "translate3d(0, " + shift.toFixed(2) + "px, 0) scale(1.08)";
    });
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
})();
