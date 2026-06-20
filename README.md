# DAKSHIN — landing page

Bold, spice-forward landing page for DAKSHIN, a family-style South Indian
restaurant near Purdue (138 S River Rd, West Lafayette, IN). Built with Vite +
React + Tailwind CSS v4. The site's single job: make people crave the food and
tap **Get Directions**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build to /dist
npm run preview    # preview the production build
```

## Where the content lives

Editable content is split into plain data files the dashboard writes to:

- `src/content/data/site.json` — hero copy, hero photo, rating, announcement banner
- `src/content/data/menu.json` — dishes (name, description, price, tags, spice, photo)
- `src/content/data/contact.json` — address, phone, hours, socials, storefront photo
- `src/content/data/reviews.json` — guest quotes

`src/content/site.js` reads those files and assembles what the components render.
It also holds the **locked** content (brand voice, the "Why DAKSHIN" section,
nav) that the dashboard intentionally cannot change. Edit the JSON to change
content by hand, or use the dashboard (below). Components never need touching.

## Content dashboard (Decap CMS)

The owner can edit the site without code at **`/admin`**, powered by
[Decap CMS](https://decapcms.org) — free, open-source, and git-based. There is
**no database and no auth server to run**: edits are saved as commits to this
repo, and publishing triggers a rebuild. Sign-in is handled by Netlify Identity.

**What the owner can edit:** hero text + photo, the announcement banner, the full
menu (add / remove / reorder dishes, prices, spice, photos), hours, phone,
address, social links, the storefront photo, and reviews.
**What's locked (no field exists, so it can't break):** brand colors, fonts,
layout, the wordmark, the "Why DAKSHIN" copy, and navigation.

**How reviewing an edit works (editorial workflow):**

1. The owner edits a field and clicks **Save** — this creates a draft, not a live
   change. The draft opens a pull request in the repo.
2. Netlify builds that pull request into a **deploy preview**: a real, full copy
   of the site at its own URL, with the edit applied. The preview link shows up
   on the draft.
3. The owner opens that link and sees the change on the actual site — real fonts,
   layout and colors — not an approximation.
4. When it looks right, they click **Publish**. The change merges, Netlify
   rebuilds, and it goes live.

There is **no preview pane inside the dashboard** on purpose: the edit screen is a
clean form, and the true-to-life preview is the Netlify deploy preview above. That
avoids maintaining a second, drift-prone copy of the site's look inside the CMS.

### One-time setup (you, once)

1. **Push this repo to GitHub** (or GitLab).
2. **Create a Netlify site** from the repo. Build settings come from
   `netlify.toml` (`npm run build` → `dist`). Deploy it.
3. In Netlify: **Site configuration → Identity → Enable Identity.**
4. Under **Identity → Registration**, set to **Invite only**.
5. Under **Identity → Services → Git Gateway**, click **Enable Git Gateway**
   (this is what lets the dashboard commit; no tokens go in the repo).
6. **Enable deploy previews for pull requests**: Site configuration → Build &
   deploy → Deploy Previews → make sure previews are built for pull requests
   (this is the default for a connected repo). This is what turns a saved draft
   into a real preview URL the owner reviews before publishing.
7. **Invite the owner**: Identity → Invite users → their email. They get a link,
   set a password, and land in the dashboard.
8. Edit `public/admin/config.yml` and set `site_url` / `display_url` to your
   live Netlify URL.

After that, the owner just visits `yoursite/admin`, signs in, edits, and
publishes. Because edits are git commits, **the Netlify deploy must stay
connected** for published changes to actually appear on the live site.

### Test the dashboard locally (optional)

```bash
npx decap-server      # in one terminal (local git backend on :8081)
npm run dev           # in another
# visit http://localhost:5173/admin  (uses local_backend, no login needed)
```

### Adding staff later

Invite more people under Netlify Identity → Invite users. Recovery: anyone with
access to the Netlify account can re-invite a locked-out user.

### Already real
- **Photos** — your own photos of butter chicken, chana chaat, chili chicken,
  chicken curry, veg fried rice, mysore bonda, vada pav, sev puri, and the
  storefront, in `public/images/` (resized for web).
- **Phone** — (765) 743-2222.
- **Address + map** — 138 S River Rd; the map resolves to your live listing.
- **Monday closed** — reflected in the hours.

### Still to confirm before launch
All of these are editable in the dashboard (or the matching JSON file):
- **Open/close times** — Tue–Sun times are best guesses. Set the real ones in
  Contact & Hours (`contact.json` → `hours`).
- **Prices** — sample values on each menu item; set your real ones (Menu).
- **Reviews** — paraphrased sentiment; swap in real Google quotes and names.
- **Rating** — hero badge shows `4.0` to match the current Google listing
  (Site Info → rating); confirm it's current.
- **Social links** — Instagram / Facebook point to `#`. Add the real links, and
  consider adding your Grubhub page (Contact & Hours → social links).
- **Logo** — the yellow "DAKSHIN." wordmark echoes your sign but is type, not
  your final logo file (locked; not editable in the dashboard).
- **More dishes** — dosa, biryani, garlic naan and chicken 65 aren't shown yet
  (no photos); add them in the Menu when you have pictures.

## Design notes

- **Dials:** Variance 7 / Motion 4 / Density 4.
- **Palette:** charred-warm base, turmeric + chili accents, curry-leaf green —
  deliberately not the cream-and-terracotta cliché.
- **Type:** Bricolage Grotesque (display) + Fraunces italic (accent) + Inter (body).
- **Motion:** gentle scroll reveals + hover states; respects
  `prefers-reduced-motion`. Reveal hiding is gated behind a `.js` class so
  content is never stuck invisible without JS.
- **Primary action** (Get Directions) appears in the header, hero, Visit
  section, footer, and a persistent thumb-reachable sticky bar on mobile.
