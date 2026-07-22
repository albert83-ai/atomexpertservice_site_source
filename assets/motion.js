(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger || reduceMotion) {
    document.querySelectorAll(".reveal-up, .reveal-media, .manifesto-word").forEach((element) => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal-up").forEach((element) => {
    gsap.fromTo(element, { y: 54, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 84%" },
    });
  });

  gsap.utils.toArray(".reveal-media").forEach((element) => {
    gsap.fromTo(element, { scale: 0.88, opacity: 0.35 }, {
      scale: 1,
      opacity: 1,
      ease: "none",
      scrollTrigger: { trigger: element, start: "top 92%", end: "bottom 58%", scrub: 1 },
    });
  });

  gsap.fromTo(".manifesto-word", { opacity: 0.1 }, {
    opacity: 1,
    stagger: 0.07,
    ease: "none",
    scrollTrigger: { trigger: ".manifesto", start: "top 78%", end: "bottom 46%", scrub: 1 },
  });

  const desktop = gsap.matchMedia();
  desktop.add("(min-width: 901px)", () => {
    ScrollTrigger.create({
      trigger: ".system-section",
      start: "top 96px",
      end: "bottom 72%",
      pin: ".system-heading",
      pinSpacing: false,
    });

    gsap.utils.toArray(".service-scene").forEach((card, index) => {
      gsap.set(card, { zIndex: index + 1 });
      gsap.fromTo(card, { scale: 0.92, opacity: 0.5 }, {
        scale: 1,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top 88%", end: "top 18%", scrub: 1 },
      });
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
