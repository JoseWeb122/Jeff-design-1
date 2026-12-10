import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "../data";
import { Logo, scrollToId } from "./UI";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 110);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const transparent = !scrolled && !menuOpen;
  const lightHeader = transparent || menuOpen;
  const closeAndScroll = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToId(href.replace("#", "")), 80);
  };

  return (
    <>
      <header
        className={`site-header ${transparent ? "header-transparent" : "header-solid"} ${
          menuOpen ? "header-menu-open" : ""
        }`}
        data-nav
      >
        <div className="header-inner">
          <Logo light={lightHeader} />

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className={`header-cta ${transparent ? "header-cta-light" : ""}`}
            onClick={() => scrollToId("contact")}
          >
            <span>Plan your journey</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`menu-toggle ${lightHeader ? "menu-toggle-light" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={24} strokeWidth={1.3} /> : <Menu size={25} strokeWidth={1.3} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-inner">
          <p className="eyebrow text-ivory/50">Travel beyond the expected</p>
          <nav aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  closeAndScroll(item.href);
                }}
                style={{ transitionDelay: menuOpen ? `${120 + index * 55}ms` : "0ms" }}
              >
                <span className="mobile-nav-number">0{index + 1}</span>
                <span>{item.label}</span>
                <ArrowUpRight size={22} strokeWidth={1.1} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="button button-light mobile-menu-cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => closeAndScroll("#contact")}
          >
            Plan your journey
          </button>
          <p className="mobile-menu-note">Los Angeles · Orange County · Everywhere</p>
        </div>
      </div>
    </>
  );
}
