/* About-page motion — editorial reveals, journey progress, light parallax. */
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
      { threshold: 0.12 }
    );
    staggerRoots.forEach(function (el) {
      staggerIO.observe(el);
    });
  }

  // Image reveal
  var reveals = document.querySelectorAll(".ab-img-reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var imgIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          imgIO.unobserve(entry.target);
        });
      },
      { threshold: 0.18 }
    );
    reveals.forEach(function (el) {
      imgIO.observe(el);
    });
  }

  // Anchor journey progress line
  var journey = document.querySelector(".ab-journey");
  var journeySection = document.querySelector("[data-anchor-journey]");
  if (journey && journeySection && !reduce) {
    var steps = Array.prototype.slice.call(journey.querySelectorAll("li"));
    var updateJourney = function () {
      var rect = journey.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var start = vh * 0.75;
      var end = vh * 0.25;
      var raw = (start - rect.top) / (rect.height + (start - end));
      var progress = Math.max(0, Math.min(1, raw));
      journey.style.setProperty("--ab-journey-progress", (progress * 100).toFixed(2) + "%");

      steps.forEach(function (step, i) {
        var ratio = (i + 0.35) / steps.length;
        if (progress >= ratio) step.classList.add("is-active");
        else step.classList.remove("is-active");
      });
    };
    window.addEventListener("scroll", updateJourney, { passive: true });
    window.addEventListener("resize", updateJourney);
    updateJourney();
  }

  if (reduce) return;

  // Soft parallax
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
      var shift = (progress - 0.5) * 40;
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
