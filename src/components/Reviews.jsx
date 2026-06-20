import { reviews } from "../content/site.js";
import { Reveal } from "./primitives.jsx";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-turmeric py-20 text-ink md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#7a1a0c]">
            What people say
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,3.8rem)] text-ink">
            {reviews.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.items.map((r, i) => (
            <Reveal
              key={i}
              delay={i * 90}
              className="flex flex-col rounded-2xl bg-cream p-7 ring-1 ring-ink/5"
            >
              <div aria-hidden="true" className="font-display text-5xl leading-none text-chili">
                &ldquo;
              </div>
              <p className="-mt-3 flex-1 text-lg leading-relaxed text-ink">{r.quote}</p>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-ink/60">
                {r.name}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
