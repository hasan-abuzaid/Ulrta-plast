# Ultra Plast — Website

Static marketing website for Ultra Plast, a blown-film plastic manufacturer.

**Stack:** Plain HTML5 + CSS custom properties + vanilla JS. No build step — drop the folder on any static host (GitHub Pages, Netlify, etc.) and it runs.

**Typography:** Space Grotesk (headings) + DM Sans (body) via Google Fonts.

---

## Content Drop Checklist

All placeholder locations use two conventions:
- **`[FILL: description]`** — must be replaced with real data before launch
- **`[PLACEHOLDER COPY: description]`** — must be replaced with real copywriting

### `index.html` — Home

| Location | Placeholder | Notes |
|---|---|---|
| `<head>` | `[PLACEHOLDER COPY: one-sentence company description for SEO meta]` | Meta description |
| Header | `[FILL: logo]` | Replace text wordmark with SVG/image logo in `.site-logo` |
| Hero (all 3 slides) | `[FILL: product photo]` → img tags are commented in the HTML | Drop JPGs: `hero-slide-1-packaging-film.jpg`, `hero-slide-2-shrink-film.jpg`, `hero-slide-3-printed-bags.jpg` |
| Hero | `[PLACEHOLDER COPY: Main hero headline, 2–4 words]` | H1 |
| Hero | `[PLACEHOLDER COPY: Hero subline]` | ~20–30 word sub-headline |
| Hero slide 1–3 | `[PLACEHOLDER COPY: Slide N headline]` | Slide card titles |
| Hero slide 1–3 | `[PLACEHOLDER COPY: Short slide description]` | 1-sentence each |
| Our Products intro | `[PLACEHOLDER COPY: product range intro]` | ~30 words |
| Product cards × 6 | `[PLACEHOLDER COPY: One-line description]` | Each product card |
| Why Ultra Plast intro | `[PLACEHOLDER COPY: value prop intro]` | ~30 words |
| Why cards × 4 | `[PLACEHOLDER COPY: describe …]` | Each why-card body |
| Our Process intro | `[PLACEHOLDER COPY: blown-film process intro]` | ~30 words |
| Process steps × 6 | `[PLACEHOLDER COPY: … step description]` | One per step |
| Certifications × 4 | `[FILL: certificate name + logo]` | Badge label + icon slot |
| Closing CTA sub | `[PLACEHOLDER COPY: invite buyers/distributors]` | ~20 words |
| Footer col 1 | `[PLACEHOLDER COPY: 2–3 sentence company description]` | Footer blurb |
| Footer contact | `[FILL: address]`, `[FILL: phone]`, `[FILL: email]`, `[FILL: P.O. Box]` | Contact details |
| Footer social | `[FILL: social links]` | Update `href="#"` on all social icon anchors |
| `<head>` | `[FILL: favicon]` | Uncomment favicon `<link>` |

---

### `products.html` — Products

| Location | Placeholder | Notes |
|---|---|---|
| Page meta | `[PLACEHOLDER COPY]` | Meta description |
| Page hero desc | `[PLACEHOLDER COPY]` | 1–2 sentences |
| **Each of 20 product cards:** | | |
| `prod-card__name` | `[FILL: product name]` | e.g. "LDPE General Purpose Film" |
| `prod-card__desc` | `[PLACEHOLDER COPY: 2–3 sentence description]` | Product body copy |
| All `spec-row__value` | `[FILL]` | Material, Thickness/Gauge, Width, Size, Application, etc. |
| Product card images × 20 | `[FILL: product photo]` | Commented `<img>` tags in each card; filenames listed in comments |
| CTA sub | `[PLACEHOLDER COPY]` | Bottom CTA band |
| Footer × all | Same as index.html footer | |

> **Agricultural Film section:** If this category doesn't apply, delete or hide the entire `<div id="agricultural-film">` block and remove its filter chip.

---

### `about.html` — About

| Location | Placeholder | Notes |
|---|---|---|
| Page meta | `[PLACEHOLDER COPY]` | Meta description |
| Intro heading | `[PLACEHOLDER COPY: Intro heading]` | H2 |
| Intro paras × 2 | `[PLACEHOLDER COPY]` | Company intro body |
| Facility photo (left) | `[FILL: facility/machine photo]` → `about-facility-overview.jpg` | Uncomment `<img>` in `.about-intro__img-slot` |
| Stats × 4 | `[FILL: number]` + `[FILL: stat label]` | Capacity stats (tonnes/month, SKUs, lines, countries) |
| Mission heading + body | `[PLACEHOLDER COPY]` | Mission card |
| Vision heading + body | `[PLACEHOLDER COPY]` | Vision card |
| Values × 4 | `[PLACEHOLDER COPY]` | Integrity / Precision / Partnership / Innovation bodies |
| Facility wide photo | `[FILL: facility wide photo]` → `facility-extrusion-line-wide.jpg` | Large facility image |
| Facility detail photos × 2 | `[FILL: die head photo]`, `[FILL: slitter/rewinder photo]` → `facility-die-head.jpg`, `facility-slitter.jpg` | |
| Facility photo 4 | `[FILL: printing/QC facility photo]` → `facility-printing-press.jpg` | |
| Extrusion specs × 4 | `[FILL: spec — …]` | Screw diameter, film width, gauge range, output rate |
| Printing specs × 4 | `[FILL: spec — …]` | Press type, colour stations, bag capacity, slitter stations |
| Team section | `[FILL: Team bios and headshots]` | Add name/title/photo for each team member |
| CTA sub | `[PLACEHOLDER COPY]` | |
| Footer × all | Same as index.html footer | |

---

### `contact.html` — Contact

| Location | Placeholder | Notes |
|---|---|---|
| Page meta + desc | `[FILL: address]`, `[FILL: phone]`, `[FILL: email]` | Meta description |
| Page hero desc | `[PLACEHOLDER COPY]` | 1–2 sentences |
| Contact details — Address | `[FILL: address — street, city, country]` | |
| Contact details — P.O. Box | `[FILL: P.O. Box number]` | |
| Contact details — Phone | `[FILL: phone number]` | |
| Contact details — Fax | `[FILL: fax number]` | |
| Contact details — Email | `[FILL: email address]` | |
| Business hours × 2 | `[FILL: working days/hours]`, `[FILL: weekend]` | |
| Map embed | `<!-- [FILL: Google Maps embed] -->` | Paste `<iframe>` from Google Maps → Share → Embed |
| Footer × all | Same as index.html footer | |

---

## Wiring the Contact Form

The form in `contact.html` does **not** submit anywhere (see `// TODO: wire form` in `js/main.js`).

To wire it, replace the comment block in the `submit` event handler with a real fetch call:

```js
// Option A: Formspree
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Accept': 'application/json' },
  body: new FormData(form)
});

// Option B: Netlify Forms — add data-netlify="true" attribute to <form> tag
// Option C: EmailJS, custom API endpoint, etc.
```

---

## Image Assets — `assets/img/`

Drop replacement images into `assets/img/`. Filenames referenced in the HTML:

**Hero slides**
- `hero-slide-1-packaging-film.jpg`
- `hero-slide-2-shrink-film.jpg`
- `hero-slide-3-printed-bags.jpg`

**Facility (About)**
- `about-facility-overview.jpg`
- `facility-extrusion-line-wide.jpg`
- `facility-die-head.jpg`
- `facility-slitter.jpg`
- `facility-printing-press.jpg`

**Products (one per card, grouped by category)**
- `prod-ldpe-general-film.jpg`
- `prod-hdpe-film.jpg`
- `prod-shrink-film-pallet.jpg`
- `prod-flat-bag.jpg`
- `prod-hdpe-film.jpg`
- *(add filenames for remaining cards)*

**Favicon**
- `favicon.svg` (or `.ico`) — uncomment the `<link>` in each `<head>`

**Logo**
- Replace the text wordmark `.site-logo__text` in all 4 pages with an `<img>` or inline SVG

---

## Deploying

No build step. Upload the entire directory to:
- **GitHub Pages:** push to `main` (or a `gh-pages` branch), enable Pages in repo settings
- **Netlify:** drag & drop the folder
- **Any static host:** rsync/FTP the folder

Arabic locale (`AR` button) is stubbed — uncomment the `TODO: i18n` sections in `js/main.js` and add a translation layer when ready.
