import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, SplitText);
export function useMotion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h1 b", {
        yPercent: 105,
        duration: 0.65,
        stagger: 0.075,
        ease: "power3.out",
      });
      gsap.from(".copy p,.copy .actions", {
        opacity: 0,
        y: 12,
        duration: 0.55,
        delay: 0.35,
        stagger: 0.08,
      });
      gsap.from(".stage", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.85,
        ease: "power3.inOut",
        clearProps: "clipPath",
      });
      gsap.from(".stage .active img", {
        scale: 1.07,
        duration: 1.5,
        ease: "power2.out",
        clearProps: "scale",
      });
      gsap.utils.toArray<HTMLElement>("h2").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 105,
              duration: 0.58,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
            }),
        });
      });
      gsap.utils
        .toArray<HTMLElement>(".reveal")
        .forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          }),
        );
      gsap.utils.toArray<HTMLElement>("[data-value]").forEach((el) => {
        const counter = { n: 0 };
        gsap.to(counter, {
          n: Number(el.dataset.value),
          duration: 1.05,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(counter.n).toLocaleString("pl-PL");
          },
          scrollTrigger: { trigger: el, start: "top 100%", once: true },
        });
      });
      gsap.fromTo(
        ".detail",
        { yPercent: 8 },
        { yPercent: -8, scrollTrigger: { trigger: ".pair", scrub: true } },
      );
      gsap.from(".layer>g", {
        x: (i) => (2.5 - i) * 40,
        scrollTrigger: {
          trigger: ".diagram",
          start: "top 95%",
          end: "center 62%",
          scrub: 0.4,
        },
      });
      gsap.fromTo(
        "#proces ol",
        { "--progress": 0 },
        {
          "--progress": 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#proces ol",
            start: "top 87%",
            end: "bottom 66%",
            scrub: 0.3,
          },
        },
      );
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
}
