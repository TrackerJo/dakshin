import { menu } from "../content/site.js";
import { Photo, SpiceMeter, Tag, Reveal } from "./primitives.jsx";

export default function Menu() {
  return (
    <section id="menu" className="relative bg-ember py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-turmeric">
            From the kitchen
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,3.8rem)] text-cream">
            A few of the favorites
          </h2>
          <p className="mt-4 text-base text-cream-dim">
            Order at the kiosk, then share a few plates across the table. Here's where most
            people start.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menu.items.map((item, i) => (
            <Reveal
              key={item.name}
              delay={(i % 3) * 80}
              className="group flex flex-col overflow-hidden rounded-2xl bg-char ring-1 ring-cream/10 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-40 w-full overflow-hidden sm:h-44">
                <Photo
                  src={item.image}
                  alt={`${item.name} at DAKSHIN`}
                  label={`Photo of ${item.name}`}
                  rounded="rounded-none"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl text-cream">{item.name}</h3>
                  <span className="shrink-0 font-display text-lg text-turmeric">{item.price}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-dim">{item.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <Tag key={t} kind={t}>{t}</Tag>
                    ))}
                  </div>
                  <SpiceMeter level={item.spice} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-cream-dim/70">{menu.note}</p>
      </div>
    </section>
  );
}
