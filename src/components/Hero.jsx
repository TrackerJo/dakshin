import { hero, highlights, directionsUrl, announcement } from "../content/site.js";
import { Photo, PinIcon, ArrowIcon } from "./primitives.jsx";

const bannerOn = announcement?.enabled && announcement.text;

const HL_ICON = {
  halal: "☪",
  veg: "🌱",
  spice: "🌶",
  price: "₹",
};

export default function Hero() {
  return (
    <section
      id="top"
      className={`relative overflow-hidden bg-char ${bannerOn ? "pt-[8.5rem] md:pt-[9.5rem]" : "pt-24 md:pt-28"}`}
    >
      {/* warm glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e8a31b 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-10 md:grid-cols-12 md:gap-8 md:pb-20">
        {/* Copy — asymmetric, takes the left 7 cols */}
        <div className="md:col-span-7 md:pt-10">
          <p className="reveal is-in font-display text-xs uppercase tracking-[0.28em] text-turmeric">
            {hero.kicker}
          </p>

          <h1 className="mt-5 font-display text-cream">
            <span className="block text-[clamp(3rem,11vw,6.5rem)] leading-[0.9]">
              {hero.headlineTop}
            </span>
            <span className="mt-1 block text-[clamp(2.4rem,8.5vw,5rem)] leading-[0.95]">
              <span className="script text-turmeric">{hero.headlineAccent}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-dim">
            {hero.sub}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-chili px-7 py-4 text-base font-semibold text-cream transition-colors duration-200 hover:bg-chili-deep"
            >
              <PinIcon className="h-5 w-5" />
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-4 text-base font-semibold text-cream ring-1 ring-cream/25 transition-colors duration-200 hover:bg-cream/5"
            >
              {hero.secondaryCta.label}
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* trust strip */}
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map((h) => (
              <li key={h.label} className="flex items-center gap-2 text-sm font-medium text-cream-dim">
                <span aria-hidden="true" className="text-base text-turmeric">{HL_ICON[h.icon]}</span>
                {h.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Hero image — bleeds tall on the right 5 cols */}
        <div className="md:col-span-5">
          <div className="relative h-[300px] sm:h-[380px] md:h-[560px]">
            <div className="absolute inset-0 -rotate-1 rounded-3xl bg-turmeric/20" />
            <Photo
              src={hero.image}
              alt={hero.imageAlt}
              label="Wide shot of your best spread: curries, dosa, biryani together"
              rounded="rounded-3xl"
              eager
              className="relative shadow-2xl ring-1 ring-cream/10"
            />
            <div className="absolute -bottom-4 left-5 rounded-2xl bg-cream px-4 py-3 shadow-xl">
              <p className="font-display text-2xl leading-none text-ink">{hero.rating}★</p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/60">
                {hero.ratingLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
