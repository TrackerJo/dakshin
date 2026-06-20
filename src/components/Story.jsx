import { story } from "../content/site.js";
import { Reveal } from "./primitives.jsx";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-char py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="font-display text-xs uppercase tracking-[0.28em] text-turmeric">
              Small room, big heart
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,3.8rem)] leading-[0.95] text-cream">
              {story.heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream-dim">{story.body}</p>
          </Reveal>

          <div className="md:col-span-7 md:pt-4">
            <ul className="space-y-px overflow-hidden rounded-2xl ring-1 ring-cream/10">
              {story.points.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={i * 90}
                  className="flex gap-5 bg-ember/60 p-6 md:p-7"
                >
                  <span className="font-display text-3xl leading-none text-turmeric">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-cream">{p.title}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-cream-dim">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
