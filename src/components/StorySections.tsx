import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import {
  articles,
  gallery,
  navItems,
  pillars,
  testimonials,
  type Article,
} from "../data";
import {
  ArrowLink,
  Button,
  EditorialImage,
  Eyebrow,
  Logo,
  Modal,
  SectionHeading,
  scrollToId,
} from "./UI";

export function Difference() {
  return (
    <section className="difference-section section-pad">
      <div className="container-editorial difference-grid">
        <div className="difference-visual" data-image-reveal>
          <div className="difference-image-wrap" data-parallax>
            <EditorialImage
              src="/images/vineyard.jpg"
              alt="Vineyard rows and a stone farmhouse in the soft light of a Provence morning"
              className="difference-image"
              loading="lazy"
            />
          </div>
          <div className="difference-image-note">
            <span>THE JEFFSET APPROACH</span>
            <p>Less ordinary.<br />More meaningful.</p>
          </div>
        </div>

        <div className="difference-copy" data-reveal>
          <SectionHeading
            eyebrow="The Jeffset difference"
            title="Thoughtful planning."
            italic="Extraordinary experiences."
          />
          <p className="difference-intro">
            Great travel is personal. It should feel less like being sold a trip and more like
            working with someone who truly understands how you want to feel.
          </p>
          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <div className="pillar" key={pillar.number} data-stagger>
                <span className="pillar-number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  const move = (direction: number) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section section-pad" aria-label="Client testimonials">
      <div className="container-editorial testimonials-inner" data-reveal>
        <div className="testimonial-topline">
          <Eyebrow>Kind words</Eyebrow>
          <span className="review-count">21 client reviews</span>
        </div>
        <Quote className="testimonial-quote-mark" size={58} strokeWidth={0.7} aria-hidden="true" />
        <div className="testimonial-stage" aria-live="polite">
          <blockquote key={active} className="testimonial-quote">
            <p>“{testimonial.quote}”</p>
            <footer>{testimonial.context}</footer>
          </blockquote>
        </div>
        <div className="testimonial-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial">
            <ArrowLeft size={19} strokeWidth={1.2} />
          </button>
          <div className="testimonial-dots" role="group" aria-label="Choose testimonial">
            {testimonials.map((item, index) => (
              <button
                type="button"
                key={item.quote}
                className={index === active ? "dot-active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-pressed={index === active}
              />
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial">
            <ArrowRight size={19} strokeWidth={1.2} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Journal({ onSelect }: { onSelect: (article: Article) => void }) {
  return (
    <section id="journal" className="journal-section section-pad">
      <div className="container-editorial">
        <div className="journal-header" data-reveal>
          <SectionHeading
            eyebrow="The travel journal"
            title="Notes from"
            italic="around the world."
            copy="City guides, culinary discoveries, beautiful stays, and a little inspiration for the journey ahead."
          />
          <span className="journal-issue">Volume No. 01</span>
        </div>

        <div className="journal-grid">
          {articles.map((article, index) => (
            <article key={article.id} className={`journal-card journal-card-${index + 1}`} data-stagger>
              <button
                type="button"
                className="journal-image-button"
                onClick={() => onSelect(article)}
                aria-label={`Read ${article.title}`}
              >
                <EditorialImage
                  src={article.image}
                  alt={article.title}
                  className="journal-image"
                  loading="lazy"
                />
                <span className="journal-image-overlay" />
                <span className="journal-read-icon">
                  <ArrowUpRight size={19} strokeWidth={1.2} aria-hidden="true" />
                </span>
              </button>
              <div className="journal-copy">
                <Eyebrow>{article.category}</Eyebrow>
                <h3>
                  <button type="button" onClick={() => onSelect(article)}>
                    {article.title}
                  </button>
                </h3>
                <p>{article.excerpt}</p>
                <ArrowLink onClick={() => onSelect(article)}>Read story</ArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActive((current) => (current === null ? null : (current + 1) % gallery.length));
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null ? null : (current - 1 + gallery.length) % gallery.length,
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const move = (direction: number) => {
    setActive((current) =>
      current === null ? null : (current + direction + gallery.length) % gallery.length,
    );
  };

  return (
    <section className="gallery-section section-pad" aria-label="Travel photography">
      <div className="container-editorial">
        <div className="gallery-header" data-reveal>
          <SectionHeading
            eyebrow="Through the lens"
            title="A world worth"
            italic="remembering."
            light
          />
          <p>Fragments from the road — places, tables, and moments that stay with us.</p>
        </div>

        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <button
              type="button"
              key={image.src}
              className={`gallery-item gallery-item-${index + 1}`}
              onClick={() => setActive(index)}
              aria-label={`Expand photograph: ${image.caption}`}
              data-stagger
            >
              <EditorialImage
                src={image.src}
                alt={image.alt}
                className="gallery-image"
                loading="lazy"
              />
              <span className="gallery-item-shade" />
              <span className="gallery-caption">{image.caption}</span>
              <span className="gallery-expand" aria-hidden="true">+</span>
            </button>
          ))}
        </div>
      </div>

      <Modal
        open={isOpen}
        onClose={() => setActive(null)}
        labelledBy="lightbox-title"
        className="lightbox-panel"
        dark
      >
        {active !== null && (
          <div
            className="lightbox-content"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return;
              const distance = event.changedTouches[0].clientX - touchStart.current;
              if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
              touchStart.current = null;
            }}
          >
            <EditorialImage
              src={gallery[active].src}
              alt={gallery[active].alt}
              className="lightbox-image"
            />
            <div className="lightbox-bar">
              <div>
                <p id="lightbox-title">{gallery[active].caption}</p>
                <span>{String(active + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
              </div>
              <div className="lightbox-nav">
                <button type="button" onClick={() => move(-1)} aria-label="Previous photograph">
                  <ChevronLeft size={22} strokeWidth={1.2} />
                </button>
                <button type="button" onClick={() => move(1)} aria-label="Next photograph">
                  <ChevronRight size={22} strokeWidth={1.2} />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export function About({ onPlan }: { onPlan: () => void }) {
  return (
    <section id="about" className="about-section section-pad">
      <div className="container-editorial about-grid">
        <div className="about-copy" data-reveal>
          <Eyebrow>Your travel advisor</Eyebrow>
          <h2 className="about-title">
            Meet Jeff
            <br />
            <em>Katcherian.</em>
          </h2>
          <p className="about-lead">
            Europhile, cultural anthropologist, husband, bon vivant, and lover of wine and baked
            goods around the globe.
          </p>
          <p>
            Based in Los Angeles and Orange County, Jeff brings curiosity, cultural appreciation,
            and a personal touch to every journey. His favorite way to discover a new city is on
            foot, leaving room for unexpected encounters, memorable cafés, extraordinary
            restaurants, and the beauty found in everyday moments.
          </p>
          <div className="about-facts">
            <div>
              <span>Based in</span>
              <p>Los Angeles, California</p>
            </div>
            <div>
              <span>Languages</span>
              <p>English & French</p>
            </div>
            <div className="about-facts-wide">
              <span>Travel specialties</span>
              <p>Europe · Mexico · California · Food & Wine · Group Travel · Luxury Travel</p>
            </div>
          </div>
          <div className="about-actions">
            <Button onClick={onPlan}>Start planning with Jeff</Button>
            <span className="pro-badge">
              <Check size={12} strokeWidth={1.8} aria-hidden="true" /> Fora Pro-tier advisor
            </span>
          </div>
        </div>

        <div className="about-visual" data-image-reveal>
          <div className="about-image-wrap">
            <EditorialImage
              src="/images/jeff-lifestyle.jpg"
              alt="A traveler in a linen shirt exploring a European city square on foot"
              className="about-image"
              loading="lazy"
            />
          </div>
          <div className="about-portrait-caption">
            <span>Always exploring.</span>
            <span>Los Angeles · Orange County</span>
          </div>
          <p className="about-handwritten" aria-hidden="true">Ready, JeffSet, Go!</p>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  return (
    <section className="newsletter-section section-pad">
      <div className="container-editorial newsletter-grid" data-reveal>
        <div>
          <Eyebrow>The occasional postcard</Eyebrow>
          <h2>A little inspiration for your <em>next escape.</em></h2>
        </div>
        <div className="newsletter-form-wrap">
          <p>
            Travel inspiration, beautiful destinations, hotel discoveries, and curated
            recommendations — delivered occasionally to your inbox.
          </p>
          {subscribed ? (
            <div className="newsletter-success" role="status">
              <span className="success-icon"><Check size={18} strokeWidth={1.5} /></span>
              <div>
                <strong>Thank you for the curiosity.</strong>
                <p>Your email has been noted in this frontend preview.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <div className={`newsletter-input-row ${error ? "input-error" : ""}`}>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Your email address"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  autoComplete="email"
                />
                <button type="submit">
                  Subscribe <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              {error && <p id="newsletter-error" className="form-error">{error}</p>}
            </form>
          )}
          <span className="newsletter-note">No noise. Just beautiful places and thoughtful ideas.</span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>Travel Beyond the Expected.</p>
            <span>Los Angeles · Orange County</span>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <div className="footer-connect">
            <Eyebrow light>Let's go somewhere</Eyebrow>
            <ArrowLink light onClick={() => scrollToId("contact")}>Begin your journey</ArrowLink>
            <a
              href="https://www.foratravel.com/advisor/jeff-katcherian"
              target="_blank"
              rel="noreferrer"
              className="footer-fora"
            >
              View Jeff's Fora profile <ArrowUpRight size={13} strokeWidth={1.4} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} The Jeffset Traveler. All rights reserved.</p>
          <p>Thoughtfully curated by Jeff Katcherian</p>
          <button type="button" onClick={() => scrollToId("top")}>
            Back to top <ArrowUp size={13} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
