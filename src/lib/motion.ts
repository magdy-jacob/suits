import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


/**
 * Motion system for the ATELIER page.
 *
 * - `[data-field]`       paragraphs: field in as they enter, field out as they leave (both scroll directions)
 * - `[data-reveal]`      one-shot fade-up, used inside pinned blocks where scrubbed triggers would drift
 * - `[data-slide]`       blocks that enter from the side ("left" default, "right" when set)
 * - `[data-pin-heading]` side headings that settle in from the left and hold while the column scrolls
 * - `[data-pin-center]`  the centred statement that pins in the middle of the viewport
 * - `[data-parallax]`    slow vertical drift, value is the strength (e.g. "0.4")
 * - `[data-hero-line]`   masked hero lines that rise into place
 */
export function initSiteMotion(root: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    /* ---------------------------------------------------------------- hero */
    const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
    if (heroLines.length) {
      gsap.from(heroLines, {
        yPercent: 118,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.09,
        delay: 0.15,
      });
    }

    const heroFades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
    if (heroFades.length) {
      gsap.from(heroFades, {
        y: 16,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.4,
      });
    }

    /* ------------------------------------------- field in / field out copy */
    gsap.utils.toArray<HTMLElement>("[data-field]").forEach((el) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      tl.fromTo(
        el,
        { y: 26, autoAlpha: 0, filter: "blur(6px)" },
        { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.1, ease: "none" },
        0,
      )
        .to(el, { duration: 0.75 }, 0.1)
        .to(
          el,
          { y: -20, autoAlpha: 0, filter: "blur(5px)", duration: 0.15, ease: "none" },
          0.85,
        );
    });

    /* --------------------------------------------------- one-shot reveals */
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 18,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    /* ------------------------------------------------- side-entering blocks */
    gsap.utils.toArray<HTMLElement>("[data-slide]").forEach((el) => {
      const fromRight = el.dataset.slide === "right";
      gsap.from(el, {
        x: fromRight ? 90 : -90,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    /* ------------------------------------------------ side heading, settle */
    gsap.utils.toArray<HTMLElement>("[data-pin-heading]").forEach((el) => {
      gsap.fromTo(
        el,
        { xPercent: -9, autoAlpha: 0 },
        {
          xPercent: 0,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "top 38%",
            scrub: 0.6,
          },
        },
      );
    });

    /* ----------------------------------------------------------- parallax */
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const strength = parseFloat(el.dataset.parallax || "0.3");
      gsap.fromTo(
        el,
        { y: strength * 34 },
        {
          y: -strength * 34,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        },
      );
    });

    /* ------------------------------ pinned statement (sticky + scrubbed) */
    gsap.utils.toArray<HTMLElement>("[data-sticky-track]").forEach((track) => {
      const stage = track.querySelector<HTMLElement>("[data-pin-center]");
      if (!stage) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 72%",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });

      tl.fromTo(
        stage,
        { xPercent: -14, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, duration: 0.28, ease: "none" },
      ).to(stage, { duration: 0.72 });
    });

    /* -------------------------------------- reduced motion: show everything */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        "[data-field], [data-reveal], [data-slide], [data-pin-heading], [data-pin-center]",
        { clearProps: "all" },
      );
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    });
  }, root);

  // Re-measure once the pins exist so later triggers line up with the spacers.
  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => ctx.revert();
}
