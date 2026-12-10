/* Ativa as animações quando os elementos entram na tela ao rolar */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    "section, .grid > div, .grid > a, footer"
  );

  targets.forEach((el, idx) => {
    if (el.id === "topo" || el.closest("#topo") || el.tagName === "HEADER") {
      return;
    }
    el.classList.add("reveal-item");
    const delayMs = (idx % 4) * 80;
    el.style.transitionDelay = delayMs + "ms";
  });

  function revealInView() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(".reveal-item:not(.is-visible)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.95 && rect.bottom > 0) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    document.querySelectorAll(".reveal-item").forEach((el) => observer.observe(el));
  }

  window.addEventListener("scroll", revealInView, { passive: true });
  window.addEventListener("resize", revealInView, { passive: true });
  window.addEventListener("load", revealInView);
  setTimeout(revealInView, 120);
})();
