import { Check, MapPin } from "lucide-react";
import type { Article, Destination, Journey, TravelStyle } from "../data";
import { Button, EditorialImage, Eyebrow, Modal } from "./UI";

export type DetailSelection =
  | { type: "destination"; data: Destination }
  | { type: "journey"; data: Journey }
  | { type: "article"; data: Article }
  | null;

export type PlanningSeed = {
  destination?: string;
  style?: TravelStyle;
  note?: string;
};

export default function DetailModal({
  selection,
  onClose,
  onPlan,
}: {
  selection: DetailSelection;
  onClose: () => void;
  onPlan: (seed: PlanningSeed) => void;
}) {
  if (!selection) return null;

  let seed: PlanningSeed = {};
  let destinationLabel = "";
  let eyebrow = "";
  let duration: string | undefined;
  let highlights: string[] = [];
  let description = "";
  let note = "";

  if (selection.type === "article") {
    const data = selection.data;
    seed = {
      destination: data.seedDestination,
      style: data.seedStyle,
      note: `Inspired by “${data.title}”.`,
    };
    eyebrow = `${data.category} · The travel journal`;
    description = data.excerpt;
  } else if (selection.type === "destination") {
    const data = selection.data;
    seed = { destination: data.name, style: "European Discovery" };
    destinationLabel = data.name;
    eyebrow = `${data.region} · Destination notes`;
    highlights = data.highlights;
    description = data.description;
    note = data.note;
  } else {
    const data = selection.data;
    seed = { destination: data.seedDestination, style: data.seedStyle };
    destinationLabel = data.destination;
    eyebrow = `${data.destination} · ${data.category}`;
    duration = data.duration;
    highlights = data.highlights;
    description = data.description;
    note = data.note;
  }

  const title = selection.type === "destination" ? selection.data.name : selection.data.title;
  const image = selection.data.image;
  const type = selection.type;

  return (
    <Modal open={Boolean(selection)} onClose={onClose} labelledBy="detail-title" className="detail-modal">
      <div className="detail-hero">
        <EditorialImage src={image} alt={title} className="detail-image" />
        <div className="detail-hero-shade" />
        <div className="detail-hero-copy">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 id="detail-title">{title}</h2>
        </div>
      </div>

      <div className="detail-body">
        {type === "article" ? (
          <>
            <p className="detail-lede">{description}</p>
            <div className="article-body">
              {selection.data.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </>
        ) : (
          <>
            <div className="detail-meta">
              {duration && <span>{duration}</span>}
              <span><MapPin size={13} strokeWidth={1.4} aria-hidden="true" /> {destinationLabel}</span>
            </div>
            <p className="detail-lede">{description}</p>
            <div className="detail-highlights">
              <Eyebrow>{type === "journey" ? "Journey highlights" : "Reasons to go"}</Eyebrow>
              <ul>
                {highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={14} strokeWidth={1.5} aria-hidden="true" /> {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <blockquote className="detail-note">
              <span>A note from Jeff</span>
              <p>“{note}”</p>
            </blockquote>
          </>
        )}

        <div className="detail-cta">
          <div>
            <h3>
              {type === "journey"
                ? "Make this journey your own."
                : type === "destination"
                  ? `Let's explore ${destinationLabel}.`
                  : "Turn inspiration into a journey."}
            </h3>
            <p>Every trip is tailored. No fixed packages, no one-size-fits-all itineraries.</p>
          </div>
          <Button onClick={() => onPlan(seed)}>
            {type === "journey" ? "Plan a similar journey" : "Start planning"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
