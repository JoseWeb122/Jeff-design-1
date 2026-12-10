import { useState } from "react";
import { ArrowRight, ArrowUpRight, Compass, MapPin } from "lucide-react";
import {
  destinations,
  experiences,
  journeys,
  type Destination,
  type Journey,
  type TravelStyle,
} from "../data";
import {
  ArrowLink,
  Button,
  EditorialImage,
  Eyebrow,
  SectionHeading,
  scrollToId,
} from "./UI";

export function Introduction({ onAbout }: { onAbout: () => void }) {
  return (
    <section id="discover" className="intro-section section-pad">
      <div className="container-editorial intro-grid">
        <div className="intro-visual" data-image-reveal>
          <div className="intro-image-wrap">
            <EditorialImage
              src="/images/european-cafe.jpg"
              alt="A quiet European café with an espresso, croissant, and morning light on a cobblestone street"
              className="intro-image"
              loading="lazy"
            />
          </div>
          <div className="intro-image-caption">
            <span>01</span>
            <span>The beauty is in the in-between.</span>
          </div>
          <div className="intro-seal" aria-hidden="true">
            <span>TRAVEL</span>
            <Compass size={24} strokeWidth={0.9} />
            <span>BEYOND</span>
          </div>
        </div>

        <div className="intro-copy" data-reveal>
          <Eyebrow>The art of travel</Eyebrow>
          <h2 className="intro-title">
            Travel is more than
            <br />
            <em>where you go.</em>
          </h2>
          <div className="intro-rule" />
          <p className="intro-lead">
            To me, the best journeys are about everything in between — the unexpected café, the
            extraordinary meal, the quiet streets of a beautiful city, and the people and places
            that stay with you long after you return.
          </p>
          <p className="intro-body">
            I'm Jeff Katcherian, a Los Angeles and Orange County-based travel advisor, cultural
            anthropologist, and unapologetic Europhile. I believe the most memorable travel is
            personal, curious, and beautifully unhurried.
          </p>
          <div className="intro-tags" aria-label="Jeff's travel philosophy">
            <span>Food & wine</span>
            <span>Architecture</span>
            <span>Culture</span>
            <span>Life on foot</span>
          </div>
          <div className="intro-cta-row">
            <Button variant="outline" onClick={onAbout}>
              Get to know Jeff
            </Button>
            <span className="intro-signature" aria-hidden="true">
              Jeff
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experiences({ onPlan }: { onPlan: (style: TravelStyle) => void }) {
  return (
    <section id="experiences" className="experiences-section section-pad">
      <div className="container-editorial">
        <div className="section-topline" data-reveal>
          <SectionHeading
            eyebrow="Signature travel experiences"
            title="Journeys shaped around"
            italic="what moves you."
            light
          />
          <p className="section-side-copy">
            Not a collection of packages. A considered point of view — built around the way you
            like to explore.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((experience, index) => (
            <button
              type="button"
              key={experience.number}
              className={`experience-card experience-card-${index + 1}`}
              onClick={() => onPlan(experience.style)}
              data-stagger
              aria-label={`Explore ${experience.title}`}
            >
              <EditorialImage
                src={experience.image}
                alt={experience.title}
                className="experience-image"
                loading="lazy"
              />
              <span className="experience-shade" />
              <span className="experience-number">{experience.number}</span>
              <span className="experience-content">
                <span className="experience-title">{experience.title}</span>
                <span className="experience-description">{experience.description}</span>
                <span className="experience-link">
                  Explore experience <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Destinations({ onSelect }: { onSelect: (destination: Destination) => void }) {
  const [filter, setFilter] = useState<"All" | "Europe" | "The Americas">("All");
  const visibleDestinations =
    filter === "All" ? destinations : destinations.filter((item) => item.region === filter);

  return (
    <section id="destinations" className="destinations-section section-pad">
      <div className="container-editorial">
        <div className="destinations-header" data-reveal>
          <SectionHeading
            eyebrow="Featured destinations"
            title="Where will curiosity"
            italic="take you?"
            copy="From familiar favorites to places that surprise you, every destination begins with a conversation."
          />
          <div className="destination-filters" role="group" aria-label="Filter destinations">
            {(["All", "Europe", "The Americas"] as const).map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "filter-active" : ""}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className={`destination-grid ${filter !== "All" ? "destination-grid-filtered" : ""}`}>
          {visibleDestinations.map((destination) => {
            const originalIndex = destinations.findIndex((item) => item.id === destination.id);
            return (
              <button
                type="button"
                key={destination.id}
                className={`destination-card destination-card-${originalIndex + 1}`}
                onClick={() => onSelect(destination)}
                data-stagger
                aria-label={`Explore ${destination.name}`}
              >
                <EditorialImage
                  src={destination.image}
                  alt={destination.description}
                  className="destination-image"
                  style={{ objectPosition: destination.imagePosition }}
                  loading="lazy"
                />
                <span className="destination-shade" />
                <span className="destination-topline">
                  <span>{destination.region}</span>
                  <ArrowUpRight size={19} strokeWidth={1.25} aria-hidden="true" />
                </span>
                <span className="destination-content">
                  <span className="destination-name">{destination.name}</span>
                  <span className="destination-tagline">{destination.tagline}</span>
                  <span className="destination-explore">
                    Explore destination <ArrowRight size={14} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="destinations-footnote" data-reveal>
          <MapPin size={14} strokeWidth={1.3} aria-hidden="true" />
          <p>Somewhere else in mind? The best journeys are often the ones we create together.</p>
          <ArrowLink onClick={() => scrollToId("contact")}>Let's talk</ArrowLink>
        </div>
      </div>
    </section>
  );
}

export function Journeys({ onSelect }: { onSelect: (journey: Journey) => void }) {
  return (
    <section id="journeys" className="journeys-section section-pad">
      <div className="container-editorial">
        <div className="journeys-header" data-reveal>
          <SectionHeading
            eyebrow="The curated travel collection"
            title="Journeys worth"
            italic="taking."
            copy="Original travel ideas and curated itineraries from Jeff's collection — a starting point for something entirely your own."
          />
          <div className="collection-count" aria-label="Six curated travel ideas">
            <span>06</span>
            <p>Curated<br />travel ideas</p>
          </div>
        </div>

        <div className="journey-grid">
          {journeys.map((journey) => (
            <article key={journey.id} className={`journey-card journey-card-${journey.number}`} data-stagger>
              <button
                type="button"
                className="journey-image-button"
                onClick={() => onSelect(journey)}
                aria-label={`Explore ${journey.title}`}
              >
                <EditorialImage
                  src={journey.image}
                  alt={journey.title}
                  className="journey-image"
                  loading="lazy"
                />
                <span className="journey-image-shade" />
                <span className="journey-number">N° {journey.number}</span>
                {journey.duration && <span className="journey-duration">{journey.duration}</span>}
                <span className="journey-image-arrow">
                  <ArrowUpRight size={20} strokeWidth={1.2} aria-hidden="true" />
                </span>
              </button>
              <div className="journey-copy">
                <Eyebrow>{journey.destination} · {journey.category}</Eyebrow>
                <h3>
                  <button type="button" onClick={() => onSelect(journey)}>
                    {journey.title}
                  </button>
                </h3>
                <p>{journey.excerpt}</p>
                <ArrowLink onClick={() => onSelect(journey)}>Explore itinerary</ArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
