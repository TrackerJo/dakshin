import { useEffect, useState } from "react";
import { brand, nav, directionsUrl, announcement } from "../content/site.js";
import { ANNOUNCEMENT_H } from "./AnnouncementBar.jsx";
import { PinIcon } from "./primitives.jsx";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const topOffset = announcement?.enabled && announcement.text ? ANNOUNCEMENT_H : 0;

  return (
    <>
      <header
        style={{ top: topOffset }}
        className={`fixed inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-char/90 backdrop-blur-md ring-1 ring-cream/10" : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
          aria-label="Primary"
        >
          <a href="#top" className="font-display text-xl font-extrabold tracking-tight text-turmeric">
            DAKSHIN<span className="text-chili">.</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-sm font-medium text-cream-dim transition-colors hover:text-cream"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-chili px-5 py-2.5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-chili-deep md:inline-flex"
          >
            <PinIcon className="h-4 w-4" />
            Get Directions
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-cream md:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-cream transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-6 bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-cream transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </nav>

        {open && (
          <div className="border-t border-cream/10 bg-char/95 px-5 py-4 md:hidden">
            <ul className="flex flex-col gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-3 text-base font-medium text-cream-dim hover:bg-cream/5 hover:text-cream"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Mobile sticky directions bar — primary action always thumb-reachable */}
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2 bg-chili py-4 text-base font-semibold text-cream shadow-[0_-8px_24px_rgba(0,0,0,0.35)] md:hidden"
      >
        <PinIcon className="h-5 w-5" />
        Get Directions · 138 S River Rd
      </a>
    </>
  );
}
