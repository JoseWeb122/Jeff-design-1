import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
} from "lucide-react";
import { destinations, travelStyles } from "../data";
import type { PlanningSeed } from "./DetailModal";
import { Button, Eyebrow, scrollToId } from "./UI";

type InquiryData = {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  style: string;
  dates: string;
  travelers: string;
  budget: string;
  notes: string;
};

const initialData: InquiryData = {
  fullName: "",
  email: "",
  phone: "",
  destination: "",
  style: "",
  dates: "",
  travelers: "2",
  budget: "",
  notes: "",
};

const steps = [
  { number: "01", label: "About you" },
  { number: "02", label: "Your journey" },
  { number: "03", label: "The details" },
  { number: "04", label: "Review" },
];

const budgets = [
  "Under $5,000",
  "$5,000–$10,000",
  "$10,000–$20,000",
  "$20,000–$40,000",
  "$40,000+",
  "Not sure yet",
];

export default function Inquiry({ seed }: { seed: PlanningSeed }) {
  const [data, setData] = useState<InquiryData>(initialData);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submitTimer = useRef<number | null>(null);

  useEffect(() => {
    setSubmitted(false);
    setStep(0);
    if (!seed.destination && !seed.style && !seed.note) return;
    setData((current) => ({
      ...current,
      destination: seed.destination || current.destination,
      style: seed.style || current.style,
      notes: seed.note
        ? `${seed.note}${current.notes ? ` ${current.notes}` : ""}`
        : current.notes,
    }));
    setSubmitted(false);
  }, [seed]);

  useEffect(() => {
    return () => {
      if (submitTimer.current) window.clearTimeout(submitTimer.current);
    };
  }, []);

  const update = (field: keyof InquiryData, value: string) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const validate = (currentStep: number) => {
    const nextErrors: Record<string, string> = {};
    if (currentStep === 0) {
      if (!data.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
        nextErrors.email = "Please enter a valid email address.";
      if (data.phone.trim() && data.phone.replace(/\D/g, "").length < 7)
        nextErrors.phone = "Please enter a valid phone number, or leave this blank.";
    }
    if (currentStep === 1) {
      if (!data.destination.trim()) nextErrors.destination = "Tell us where you are dreaming of.";
      if (!data.style) nextErrors.style = "Choose the travel style that feels closest.";
      if (!data.dates.trim()) nextErrors.dates = "An approximate date or season is perfect.";
    }
    if (currentStep === 2) {
      const travelers = Number(data.travelers);
      if (!Number.isInteger(travelers) || travelers < 1 || travelers > 50)
        nextErrors.travelers = "Enter a number between 1 and 50.";
      if (!data.budget) nextErrors.budget = "Choose an estimated budget, or select “Not sure yet.”";
      if (!data.notes.trim()) nextErrors.notes = "Share a little about your ideal trip.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 3) {
      next();
      return;
    }
    setSaving(true);
    submitTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem("jeffset-travel-brief", JSON.stringify({ ...data, savedAt: new Date().toISOString() }));
      } catch {
        // The confirmation still works when storage is unavailable.
      }
      setSaving(false);
      setSubmitted(true);
    }, 850);
  };

  const downloadBrief = () => {
    const brief = [
      "THE JEFFSET TRAVELER — TRAVEL BRIEF",
      "",
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Destination: ${data.destination}`,
      `Travel style: ${data.style}`,
      `Approximate dates: ${data.dates}`,
      `Travelers: ${data.travelers}`,
      `Estimated budget: ${data.budget}`,
      "",
      "IDEAL TRIP",
      data.notes,
      "",
      "Prepared in a frontend preview. This brief has not been sent to Jeff Katcherian.",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-jeffset-travel-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setData(initialData);
    setErrors({});
    setStep(0);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="inquiry-section section-pad">
      <div className="container-editorial inquiry-grid">
        <div className="inquiry-intro" data-reveal>
          <Eyebrow>Travel inquiry</Eyebrow>
          <h2>Your next great journey <em>starts here.</em></h2>
          <p className="inquiry-lede">
            Tell Jeff what you've been dreaming about. Whether it's a European escape, a culinary
            adventure, or a special celebration, let's create something unforgettable.
          </p>
          <div className="inquiry-contact-list">
            <div><MapPin size={16} strokeWidth={1.3} /><span>Los Angeles · Orange County</span></div>
            <div><Mail size={16} strokeWidth={1.3} /><span>Begin with a conversation</span></div>
          </div>
          <blockquote className="inquiry-quote">
            “Nothing makes me happier than creating seamless itineraries that provide every
            traveler with beautiful, unforgettable experiences.”
            <cite>— Jeff Katcherian</cite>
          </blockquote>
          <div className="inquiry-assurance">
            <Check size={14} strokeWidth={1.5} aria-hidden="true" />
            <p>Thoughtful, personal, and obligation-free. Every journey begins with listening.</p>
          </div>
        </div>

        <div className="inquiry-card" data-reveal>
          {submitted ? (
            <div className="inquiry-success" role="status">
              <span className="inquiry-success-icon"><CheckCircle2 size={34} strokeWidth={1.1} /></span>
              <Eyebrow>Your travel brief is ready</Eyebrow>
              <h3>Thank you, {data.fullName.split(" ")[0]}.</h3>
              <p>
                Your journey notes have been saved on this device. This is a frontend preview, so
                nothing has been sent to Jeff yet.
              </p>
              <div className="success-summary">
                <div><span>Destination</span><strong>{data.destination}</strong></div>
                <div><span>Travel style</span><strong>{data.style}</strong></div>
                <div><span>When</span><strong>{data.dates}</strong></div>
                <div><span>Travelers</span><strong>{data.travelers}</strong></div>
              </div>
              <div className="success-actions">
                <Button onClick={downloadBrief}>Download my brief</Button>
                <a
                  href="https://www.foratravel.com/advisor/jeff-katcherian"
                  target="_blank"
                  rel="noreferrer"
                  className="success-fora"
                >
                  Continue with Jeff on Fora <ArrowUpRight size={15} strokeWidth={1.4} />
                </a>
              </div>
              <button type="button" className="text-button" onClick={reset}>Start another inquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="form-progress" aria-label={`Step ${step + 1} of ${steps.length}`}>
                {steps.map((item, index) => (
                  <div
                    key={item.number}
                    className={`progress-step ${index === step ? "progress-active" : ""} ${
                      index < step ? "progress-complete" : ""
                    }`}
                    aria-current={index === step ? "step" : undefined}
                  >
                    <span>{index < step ? <Check size={12} strokeWidth={2} /> : item.number}</span>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="form-step-heading">
                <Eyebrow>Step {step + 1} of 4</Eyebrow>
                <h3>
                  {step === 0 && "First, a little about you."}
                  {step === 1 && "Where shall we begin?"}
                  {step === 2 && "Let's fill in the details."}
                  {step === 3 && "Your journey, at a glance."}
                </h3>
                <p>
                  {step === 0 && "The essentials, so every conversation can feel personal."}
                  {step === 1 && "A destination, a feeling, a season — it all starts somewhere."}
                  {step === 2 && "A few practical notes help shape the right experience."}
                  {step === 3 && "Review your brief before saving it on this device."}
                </p>
              </div>

              {step === 0 && (
                <div className="form-fields">
                  <div className="field">
                    <label htmlFor="fullName">Full name <span>*</span></label>
                    <input
                      id="fullName"
                      value={data.fullName}
                      onChange={(event) => update("fullName", event.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    />
                    {errors.fullName && <p className="form-error" id="fullName-error">{errors.fullName}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email address <span>*</span></label>
                    <input
                      id="email"
                      type="email"
                      value={data.email}
                      onChange={(event) => update("email", event.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && <p className="form-error" id="email-error">{errors.email}</p>}
                  </div>
                  <div className="field field-full">
                    <label htmlFor="phone">Phone number <small>Optional</small></label>
                    <input
                      id="phone"
                      type="tel"
                      value={data.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      placeholder="Include country code if outside the U.S."
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                    />
                    {errors.phone && <p className="form-error" id="phone-error">{errors.phone}</p>}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="form-fields">
                  <div className="field field-full">
                    <label htmlFor="destination">Preferred destination <span>*</span></label>
                    <input
                      id="destination"
                      list="destination-options"
                      value={data.destination}
                      onChange={(event) => update("destination", event.target.value)}
                      placeholder="A country, region, or somewhere you're curious about"
                      aria-invalid={Boolean(errors.destination)}
                      aria-describedby={errors.destination ? "destination-error" : undefined}
                    />
                    <datalist id="destination-options">
                      {destinations.map((destination) => <option key={destination.id} value={destination.name} />)}
                      <option value="Belgium" />
                      <option value="United Kingdom" />
                      <option value="Mediterranean" />
                      <option value="Not sure yet" />
                    </datalist>
                    {errors.destination && <p className="form-error" id="destination-error">{errors.destination}</p>}
                  </div>
                  <fieldset className="field field-full style-fieldset">
                    <legend>What kind of journey are you imagining? <span>*</span></legend>
                    <div className="style-options">
                      {travelStyles.map((style) => (
                        <button
                          type="button"
                          key={style}
                          className={data.style === style ? "style-selected" : ""}
                          onClick={() => update("style", style)}
                          aria-pressed={data.style === style}
                        >
                          {data.style === style && <Check size={12} strokeWidth={1.8} aria-hidden="true" />}
                          {style}
                        </button>
                      ))}
                    </div>
                    {errors.style && <p className="form-error">{errors.style}</p>}
                  </fieldset>
                  <div className="field field-full">
                    <label htmlFor="dates">Approximate travel dates <span>*</span></label>
                    <input
                      id="dates"
                      value={data.dates}
                      onChange={(event) => update("dates", event.target.value)}
                      placeholder="e.g. September 2026, or 10–14 days in early fall"
                      aria-invalid={Boolean(errors.dates)}
                      aria-describedby={errors.dates ? "dates-error" : undefined}
                    />
                    {errors.dates && <p className="form-error" id="dates-error">{errors.dates}</p>}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="form-fields">
                  <div className="field">
                    <label htmlFor="travelers">Number of travelers <span>*</span></label>
                    <input
                      id="travelers"
                      type="number"
                      min="1"
                      max="50"
                      value={data.travelers}
                      onChange={(event) => update("travelers", event.target.value)}
                      aria-invalid={Boolean(errors.travelers)}
                      aria-describedby={errors.travelers ? "travelers-error" : undefined}
                    />
                    {errors.travelers && <p className="form-error" id="travelers-error">{errors.travelers}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="budget">Estimated budget <span>*</span></label>
                    <select
                      id="budget"
                      value={data.budget}
                      onChange={(event) => update("budget", event.target.value)}
                      aria-invalid={Boolean(errors.budget)}
                      aria-describedby={errors.budget ? "budget-error" : undefined}
                    >
                      <option value="">Select a range</option>
                      {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                    </select>
                    {errors.budget && <p className="form-error" id="budget-error">{errors.budget}</p>}
                  </div>
                  <div className="field field-full">
                    <label htmlFor="notes">Tell us about your ideal trip <span>*</span></label>
                    <textarea
                      id="notes"
                      rows={5}
                      value={data.notes}
                      onChange={(event) => update("notes", event.target.value)}
                      placeholder="What do you love? What would make this trip feel unforgettable? Any special occasions, must-dos, or things you would rather skip?"
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? "notes-error" : undefined}
                    />
                    {errors.notes && <p className="form-error" id="notes-error">{errors.notes}</p>}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="review-step">
                  <ReviewBlock title="About you" onEdit={() => setStep(0)}>
                    <ReviewItem label="Name" value={data.fullName} />
                    <ReviewItem label="Email" value={data.email} />
                    <ReviewItem label="Phone" value={data.phone || "Not provided"} />
                  </ReviewBlock>
                  <ReviewBlock title="Your journey" onEdit={() => setStep(1)}>
                    <ReviewItem label="Destination" value={data.destination} />
                    <ReviewItem label="Travel style" value={data.style} />
                    <ReviewItem label="Approximate dates" value={data.dates} />
                  </ReviewBlock>
                  <ReviewBlock title="The details" onEdit={() => setStep(2)}>
                    <ReviewItem label="Travelers" value={data.travelers} />
                    <ReviewItem label="Estimated budget" value={data.budget} />
                    <div className="review-item review-item-full">
                      <span>Your ideal trip</span>
                      <p>{data.notes}</p>
                    </div>
                  </ReviewBlock>
                  <p className="review-disclaimer">
                    This frontend preview saves your brief locally. It does not send an inquiry to Jeff.
                  </p>
                </div>
              )}

              <div className="form-navigation">
                {step > 0 ? (
                  <button type="button" className="form-back" onClick={() => setStep((current) => current - 1)}>
                    <ArrowLeft size={15} strokeWidth={1.4} aria-hidden="true" /> Previous
                  </button>
                ) : (
                  <span />
                )}
                <Button type="submit" disabled={saving}>
                  {saving ? "Preparing your brief…" : step === 3 ? "Save my travel brief" : "Continue"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="container-editorial inquiry-bottom-note">
        <span>Prefer to start with a real conversation?</span>
        <button type="button" onClick={() => scrollToId("about")}>Meet Jeff first <ArrowRight size={14} strokeWidth={1.4} /></button>
      </div>
    </section>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="review-block">
      <div className="review-block-heading">
        <h4>{title}</h4>
        <button type="button" onClick={onEdit}>Edit</button>
      </div>
      <div className="review-grid">{children}</div>
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="review-item">
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}
