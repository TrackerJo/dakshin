import { useEffect, useRef, useState } from "react";

/* Scroll-reveal: adds .is-in when the element enters view (once).
   Honors prefers-reduced-motion via the CSS .reveal rule. */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { "--reveal-delay": `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* Photo: renders a real image when `src` is set, otherwise a styled,
   clearly-labeled placeholder so the owner knows exactly where to drop
   a real photo. `label` describes the intended shot. */
export function Photo({ src, alt, label, className = "", rounded = "rounded-2xl", eager = false }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={`h-full w-full object-cover ${rounded} ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label || alt}`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${rounded} ${className}`}
      style={{
        background:
          "radial-gradient(120% 120% at 20% 0%, #3a1e16 0%, #2a1512 45%, #160b08 100%)",
      }}
    >
      <div className="grain absolute inset-0" />
      <div className="relative z-10 px-5 text-center">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-turmeric/15 ring-1 ring-turmeric/40">
          <CameraIcon className="h-5 w-5 text-turmeric" />
        </div>
        <p className="font-display text-sm uppercase tracking-[0.18em] text-turmeric">
          Add photo
        </p>
        <p className="mt-1 text-[13px] leading-snug text-cream-dim">{label || alt}</p>
      </div>
    </div>
  );
}

/* Spice meter: 0–3 chilis. Accessible label, decorative glyphs hidden. */
export function SpiceMeter({ level = 0 }) {
  const labels = ["No heat", "Mild", "Medium", "Hot"];
  return (
    <span
      role="img"
      className="inline-flex items-center gap-0.5"
      title={labels[level]}
      aria-label={`Spice level: ${labels[level]}`}
    >
      {[0, 1, 2].map((i) => (
        <ChiliIcon
          key={i}
          aria-hidden="true"
          className={`h-3.5 w-3.5 ${i < level ? "text-chili" : "text-cream/20"}`}
        />
      ))}
    </span>
  );
}

export function Tag({ kind, children }) {
  const styles =
    kind === "halal"
      ? "bg-leaf/20 text-leaf ring-leaf/40"
      : kind === "veg"
      ? "bg-leaf/15 text-[#9fc06f] ring-leaf/30"
      : kind === "signature"
      ? "bg-turmeric/15 text-turmeric ring-turmeric/40"
      : "bg-cream/10 text-cream-dim ring-cream/20";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ring-1 ${styles}`}
    >
      {children}
    </span>
  );
}

/* ── Icons (inline SVG, currentColor) ── */
export function CameraIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2L8 5h8l1.5 2h2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-9Z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}

export function ChiliIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5 18c5.5 1 11-2.5 12.2-9.2.2-1 .2-2.3 1.3-2.8.9-.4 2-.2 2.5.6-.8.1-1.4.6-1.6 1.4 1 .2 1.7 1 1.6 2-1.1-.5-2 .1-2.3 1.1C17.4 18 11 21 5 20a1 1 0 0 1 0-2Z" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
