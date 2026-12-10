import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EditorialImage, scrollToId } from "./UI";

gsap.registerPlugin(ScrollTrigger);

const firstLine = "See the World.";
const secondLine = "Feel Every Moment.";

function AnimatedLine({ text, italic = false }: { text: string; italic?: boolean }) {
  return (
    <span className={`hero-line ${italic ? "hero-line-italic" : ""}`} aria-hidden="true">
      {text.split("").map((character, index) => (
        <span className="hero-character-wrap" key={`${character}-${index}`}>
          <span className="hero-character">{character === " " ? "\u00A0" : character}</span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(
          imageRef.current,
          { clipPath: "inset(0 0 100% 0)", scale: 1.1 },
          { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.8, ease: "power2.inOut" },
        )
        .from(
          ".hero-eyebrow",
          { opacity: 0, y: 18, duration: 0.8 },
          0.55,
        )
        .from(
          ".hero-character",
          { yPercent: 115, rotate: 2, duration: 1.05, stagger: 0.026, ease: "power4.out" },
          0.72,
        )
        .from(
          ".hero-description",
          { opacity: 0, y: 24, duration: 0.9 },
          1.25,
        )
        .from(
          ".hero-actions",
          { opacity: 0, y: 20, duration: 0.8 },
          1.4,
        )
        .from(
          ".hero-footer",
          { opacity: 0, duration: 0.9 },
          1.65,
        );

      gsap.to(imageRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero" aria-label="Welcome to The Jeffset Traveler">
      <div ref={imageRef} className="hero-media">
        <EditorialImage
          src="/images/hero-amalfi.jpg"
          alt="The pastel villages of the Amalfi Coast cascading toward the Mediterranean Sea at golden hour"
          className="hero-image"
          fetchPriority="high"
          loading="eager"
        />
        <div className="hero-overlay" />
        <div className="hero-grain" />
      </div>

      <div className="hero-content container-editorial">
        <p className="hero-eyebrow eyebrow text-ivory/80">Travel, thoughtfully curated</p>
        <h1 className="hero-title" aria-label="See the World. Feel Every Moment.">
          <AnimatedLine text={firstLine} />
          <AnimatedLine text={secondLine} italic />
        </h1>
        <p className="hero-description">
          Exceptional journeys begin with curiosity. Discover extraordinary places, unforgettable
          tables, beautiful stays, and meaningful experiences — thoughtfully brought together by
          Jeff Katcherian.
        </p>
        <div className="hero-actions">
          <button type="button" className="button button-light" onClick={() => scrollToId("contact")}>
            <span>Plan your journey</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <a href="#destinations" className="hero-secondary">
            <span>Explore the world</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero-footer container-editorial">
        <a href="#discover" className="scroll-cue" aria-label="Scroll to discover">
          <span className="scroll-cue-line" />
          <ArrowDown size={14} strokeWidth={1.3} aria-hidden="true" />
          <span>Scroll to discover</span>
        </a>
        <div className="hero-location">
          <MapPin size={13} strokeWidth={1.4} aria-hidden="true" />
          <span>Amalfi Coast · Italy</span>
          <span className="hero-location-index">01 / 07</span>
        </div>
      </div>
    </section>
  );
}
