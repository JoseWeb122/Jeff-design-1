import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/Header";
import Hero from "./components/Hero";
import {
  Destinations,
  Experiences,
  Introduction,
  Journeys,
} from "./components/DiscoverSections";
import {
  About,
  Difference,
  Footer,
  Gallery,
  Journal,
  Newsletter,
  Testimonials,
} from "./components/StorySections";
import DetailModal, { type DetailSelection, type PlanningSeed } from "./components/DetailModal";
import Inquiry from "./components/Inquiry";
import { scrollToId } from "./components/UI";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<DetailSelection>(null);
  const [planningSeed, setPlanningSeed] = useState<PlanningSeed>({});

  const closeSelection = useCallback(() => setSelection(null), []);

  const startPlanning = useCallback((seed: PlanningSeed = {}) => {
    setSelection(null);
    setPlanningSeed({ ...seed });
    window.setTimeout(() => scrollToId("contact"), 90);
  }, []);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const context = gsap.context(() => {
      gsap.from(".site-header", {
        opacity: 0,
        y: -16,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((element, index) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: (index % 3) * 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 91%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(0 0 14% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.35,
            ease: "power3.inOut",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const image = element.querySelector("img");
        if (!image) return;
        gsap.fromTo(
          image,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, rootRef);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="site-shell">
      <a href="#discover" className="skip-link">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Introduction onAbout={() => scrollToId("about")} />
        <Experiences onPlan={(style) => startPlanning({ style })} />
        <Destinations onSelect={(data) => setSelection({ type: "destination", data })} />
        <Journeys onSelect={(data) => setSelection({ type: "journey", data })} />
        <Difference />
        <Testimonials />
        <Journal onSelect={(data) => setSelection({ type: "article", data })} />
        <Gallery />
        <About onPlan={() => startPlanning()} />
        <Inquiry seed={planningSeed} />
        <Newsletter />
      </main>
      <Footer />
      <DetailModal selection={selection} onClose={closeSelection} onPlan={startPlanning} />
    </div>
  );
}
