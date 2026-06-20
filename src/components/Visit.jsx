import { visit, directionsUrl } from "../content/site.js";
import { Reveal, PinIcon, Photo } from "./primitives.jsx";

const telHref = "tel:" + visit.phone.replace(/[^0-9+]/g, "");
const mapEmbed = `https://maps.google.com/maps?q=${visit.mapQuery}&z=15&output=embed`;

export default function Visit() {
  return (
    <section id="visit" className="bg-char py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="overflow-hidden rounded-3xl ring-1 ring-cream/10">
          <div className="grid md:grid-cols-2">
            {/* Details */}
            <div className="bg-ember p-8 md:p-12">
              <Reveal>
                <p className="font-display text-xs uppercase tracking-[0.28em] text-turmeric">
                  Come eat
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,5.5vw,3.4rem)] text-cream">
                  {visit.heading}
                </h2>

                <div className="mt-7 flex items-start gap-3">
                  <PinIcon className="mt-1 h-5 w-5 shrink-0 text-chili" />
                  <div>
                    <p className="text-lg font-medium text-cream">{visit.address}</p>
                    <p className="text-sm text-cream-dim">{visit.near}</p>
                  </div>
                </div>

                <div className="mt-7">
                  <p className="font-display text-sm uppercase tracking-[0.18em] text-cream-dim">
                    Hours
                  </p>
                  <dl className="mt-3 space-y-1.5">
                    {visit.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-6 text-sm">
                        <dt className="text-cream-dim">{h.day}</dt>
                        <dd className="font-medium text-cream">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-chili px-6 py-3.5 text-base font-semibold text-cream transition-colors duration-200 hover:bg-chili-deep"
                  >
                    <PinIcon className="h-5 w-5" />
                    Get Directions
                  </a>
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold text-cream ring-1 ring-cream/25 transition-colors duration-200 hover:bg-cream/5"
                  >
                    Call {visit.phone}
                  </a>
                </div>
                {visit.storefrontImage && (
                  <figure className="mt-8">
                    <div className="h-40 w-full overflow-hidden rounded-2xl ring-1 ring-cream/10 sm:h-48">
                      <Photo
                        src={visit.storefrontImage}
                        alt="The DAKSHIN storefront on River Road, with its bright yellow sign"
                        label="Storefront photo"
                        rounded="rounded-2xl"
                      />
                    </div>
                    <figcaption className="mt-2 text-xs text-cream-dim/70">
                      Look for the bright yellow sign on River Road.
                    </figcaption>
                  </figure>
                )}
              </Reveal>
            </div>

            {/* Map */}
            <div className="min-h-[320px] md:min-h-full">
              <iframe
                title="Map to DAKSHIN, 138 S River Rd, West Lafayette"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 grayscale-[0.15]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
