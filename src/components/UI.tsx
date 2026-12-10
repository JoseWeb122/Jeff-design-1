import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";
import { ArrowRight, ImageOff, X } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="The Jeffset Traveler — back to top"
    >
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 38 38" fill="none">
          <circle cx="19" cy="19" r="17.5" stroke="currentColor" strokeWidth="0.8" />
          <path d="M10 26L19 9L28 26H10Z" stroke="currentColor" strokeWidth="0.9" />
          <path d="M14.5 19.5H23.5M19 9V27" stroke="currentColor" strokeWidth="0.7" />
          <path d="M7 19H12M26 19H31" stroke="currentColor" strokeWidth="0.7" />
        </svg>
      </span>
      <span className="logo-type">
        <span>THE JEFFSET</span>
        <span>TRAVELER</span>
      </span>
    </a>
  );
}

export function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${light ? "text-ivory/75" : "text-forest/65"} ${className}`}>
      {children}
    </p>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "text";
};

export function Button({
  children,
  variant = "solid",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button className={`button button-${variant} ${className}`} {...props}>
      <span>{children}</span>
      <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}

export function ArrowLink({
  children,
  onClick,
  light = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`arrow-link ${light ? "arrow-link-light" : ""} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  italic,
  copy,
  light = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  copy?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading ${align === "center" ? "text-center mx-auto" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`section-title ${light ? "text-ivory" : "text-forest"}`}>
        {title}
        {italic && (
          <>
            {" "}
            <em>{italic}</em>
          </>
        )}
      </h2>
      {copy && (
        <p className={`section-copy ${light ? "text-ivory/65" : "text-forest/65"}`}>
          {copy}
        </p>
      )}
    </div>
  );
}

type EditorialImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallback?: string;
  wrapperClassName?: string;
};

export function EditorialImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  fallback = "/images/hero-amalfi.jpg",
  ...props
}: EditorialImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className={`image-fallback ${wrapperClassName}`} role="img" aria-label={alt}>
        <ImageOff size={28} strokeWidth={1} aria-hidden="true" />
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (currentSrc !== fallback) setCurrentSrc(fallback);
        else setFailed(true);
      }}
      {...props}
    />
  );
}

export function Modal({
  open,
  onClose,
  children,
  labelledBy,
  className = "",
  dark = false,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy: string;
  className?: string;
  dark?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={`modal-backdrop ${dark ? "modal-dark" : ""}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={`modal-panel ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={21} strokeWidth={1.4} />
        </button>
        {children}
      </div>
    </div>
  );
}

export function scrollToId(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
