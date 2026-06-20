import { brand, footer, visit, nav, directionsUrl } from "../content/site.js";

export default function Footer() {
  // Only show social links that have a real URL (not the "#" placeholder).
  const realSocials = (footer.socials || []).filter(
    (s) => s.href && s.href !== "#"
  );

  return (
    <footer className="border-t border-cream/10 bg-char pb-24 pt-14 md:pb-14">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-extrabold tracking-tight text-turmeric">
              {brand.name}<span className="text-chili">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-dim">{footer.blurb}</p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-cream-dim">Visit</p>
            <address className="mt-3 not-italic text-sm leading-relaxed text-cream">
              {visit.address}
              <br />
              <a href={"tel:" + visit.phone.replace(/[^0-9+]/g, "")} className="hover:text-turmeric">
                {visit.phone}
              </a>
            </address>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-turmeric hover:underline"
            >
              Get directions →
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-cream-dim">Explore</p>
            <ul className="mt-3 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-cream hover:text-turmeric">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {realSocials.length > 0 && (
            <div className="md:col-span-2">
              <p className="font-display text-xs uppercase tracking-[0.2em] text-cream-dim">Follow</p>
              <ul className="mt-3 space-y-2">
                {realSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-cream hover:text-turmeric"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream-dim/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. Family-style South Indian, near Purdue.</p>
          <a href="/admin/" className="text-cream-dim/60 transition-colors hover:text-turmeric">
            Owner login
          </a>
        </div>
      </div>
    </footer>
  );
}
