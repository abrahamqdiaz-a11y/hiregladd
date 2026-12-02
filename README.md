# HireGladd — hiregladd.com

Marketing site for HireGladd, built with Next.js (App Router) + Tailwind CSS, exported as static HTML and hosted on Netlify.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Before launch: fill these in

| What | Where |
|---|---|
| Calendar booking link `[BOOKING LINK]` | `content/en/site.ts` → `site.bookingUrl` |
| Contact email / phone (optional, footer + privacy) | `content/en/site.ts` → `site.contactEmail`, `site.contactPhone` |
| Your name, title and bio | `content/en/site.ts` → `about.founder` |
| Real proof (quotes / results, with permission) | `content/en/site.ts` → `home.proof.items` |
| Privacy policy review (draft) | `app/privacy/page.tsx` |

Placeholders show as yellow dashed boxes on local builds and Netlify deploy previews. On the live production site they're hidden until filled in.

## Editing copy

All wording lives in `content/en/`:

- `content/en/site.ts`: homepage, about, contact, thank-you, the Outsourced Business Operations page (`operations`) and shared copy (nav, footer, How it works).
- `content/en/industries/*.json`: one file per industry page.

### Adding an industry

Copy one of the files in `content/en/industries/`, give it a new `slug`, `order` and content, and save it. The new page at `/industries/<slug>/`, the industries index, the homepage row, the footer, the form's industry dropdown and the sitemap all update automatically. The build fails with a clear message if a field is missing, if there aren't exactly 3 pains, or if there aren't 4–5 FAQs.

Each industry must have its own roles, tasks, pains and FAQs. Don't copy text and only swap the industry name.

### City pages (cleaning companies)

City pillar pages live at `/cleaning-companies/<city>/` and come from `content/en/cities/*.json` (Los Angeles, Miami, Sarasota, DC/DMV). To add a city, copy one file, change the `slug`, `order` and content, and save. The page, the sitemap, the "We also hire in" links on the other city pages and the "Where we hire" list on the Commercial Cleaning page all update automatically. Write each city's pains, challenges, roles and FAQs for that market. Don't just swap the city name.

`/cleaning-companies` itself redirects to `/industries/commercial-cleaning/` (see `public/_redirects`).

### Insights (articles)

Articles are Markdown files in `content/en/articles/<slug>.md`, served at `/insights/<slug>/` (old `/articles/` links redirect there). The front matter options are documented at the top of `lib/articles.ts` (title, description, date, optional `updated`, `industries` and `draft`). Use `##` for section headings; they become the "In this article" list. An article tagged with `industries: [commercial-cleaning]` also shows under "Read next" on that industry page and its city pages. `draft: true` hides it on the live site.

## Contact form (Netlify Forms)

- The form is `components/ContactForm.tsx`.
- Netlify detects it from the plain-HTML copy in `public/__forms.html`. **If you add, remove or rename a field, update both files.**
- Spam protection: a hidden honeypot field (`bot-field`).
- After sending, visitors land on `/thank-you/`.
- The last field (`needs`) changes its question with the service chosen: roles to fill, work to hand off, or both.
- The "What do you need help with?" field (hiring, business operations or both) can be preselected with a link like `/contact/?service=operations` (keys are in `contact.form.services`).
- Submissions appear in Netlify → Site → Forms. Set up email notifications there.

## Job seeker application (`/jobs/` and `/es/trabajos/`)

- Copy for both languages is in `content/jobs.ts` (`jobsEn`, `jobsEs`, same shape). The page template is `components/JobsPage.tsx`; the form is `components/ApplyForm.tsx`.
- Both pages post to one Netlify form named `apply`. The hidden `page-language` field says which page it came from, and option values are always English, so submissions read the same in Netlify.
- After sending, applicants land on `/jobs/thanks/` or `/es/trabajos/gracias/`.
- The form is also declared in `public/__forms.html`. **If you add, remove or rename a field, update both files.**
- Set up a Netlify notification for the `apply` form, and reply quickly. The pages tell applicants we'll call or text when there's a match.
- The pages make no promise of a specific job and list no openings. If you later post real openings, add them with JobPosting schema so they show in Google's job search, and only for jobs that are really open.

## Spanish later

Copy lives under `content/en/`, and `lib/types.ts` has a `Locale` type. To add Spanish: create `content/es/` with the same shape, add `"es"` to `Locale`, and add `/es/` routes that read from it.

## SEO

- Unique title, description, canonical URL and Open Graph tags per page (`lib/seo.ts`).
- Organization schema on every page; Service and FAQ schema on the homepage, industry pages and the Outsourced Business Operations page (`/services/outsourced-business-operations/`, which also has breadcrumb schema) (`lib/schema.ts`).
- `sitemap.xml` and `robots.txt` are generated at build time.
- Social share image: `public/og.png` (regenerate with `node scripts/make-images.mjs`).

## Deploy (Netlify)

`netlify.toml` sets build command `npm run build` and publish directory `out`. Connect this GitHub repo in Netlify, and it deploys on every push.
