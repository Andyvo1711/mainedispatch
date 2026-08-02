# Maine Dispatch

**Reporting from the Edge of New England.**

Maine Dispatch is a statewide news publication covering Maine from Portland and the working coast to interior forests, mountain communities, river towns and Aroostook County. Built with Next.js, TypeScript, Tailwind CSS and a Markdown content system — no database, no CMS, no authentication.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

To build for production:

```bash
npm run build
npm run start
```

The production build completes with no TypeScript errors, ESLint errors, or static-generation failures.

## Git Setup

```bash
git init
git add .
git commit -m "Initial Maine Dispatch website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel will detect the Next.js framework automatically — no build configuration is required.
4. Set the `NEXT_PUBLIC_SITE_URL` environment variable (see below) in your Vercel project settings.
5. Deploy. Every push to `main` will trigger a redeploy automatically.

## Configuring `NEXT_PUBLIC_SITE_URL`

The site uses `NEXT_PUBLIC_SITE_URL` to generate canonical URLs, Open Graph tags, JSON-LD structured data, the sitemap and robots.txt.

Create a `.env.local` file for local development:

```text
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

In Vercel, set the same variable to your production domain, e.g.:

```text
NEXT_PUBLIC_SITE_URL=https://www.mainedispatch.com
```

If the variable is not set, the site safely falls back to `http://localhost:3000` — it will never crash metadata generation, the sitemap, or structured data.

## Publishing a New Article

Maine Dispatch supports an **unlimited** number of Markdown articles. Publishing a normal article never requires editing application source code.

1. Create a new `.md` file inside `/content/articles`. The filename doesn't matter — the article's `slug` field (or filename, as a fallback) determines its URL.
2. Add valid YAML frontmatter:

   ```yaml
   ---
   title: "Your Headline Here"
   slug: "your-headline-here"
   excerpt: "A one or two sentence summary of the story."
   date: "2026-08-01"
   author: "Maine Dispatch Staff"
   category: "maine"
   location: "portland"
   region: "greater-portland"
   image: "https://images.unsplash.com/photo-example"
   featured: false
   breaking: false
   tags:
     - Maine
     - Communities
   ---
   ```

3. Write the article body in Markdown below the frontmatter — paragraphs, `##`/`###` headings, lists, blockquotes, links, bold/italic text and images are all supported.
4. Commit the file.
5. Push to GitHub.
6. Vercel automatically redeploys, and the article appears in its category archive, local/regional archive, tag pages, search, the sitemap and related-articles logic — automatically.

### Frontmatter reference

| Field      | Required | Notes                                                                 |
|------------|----------|------------------------------------------------------------------------|
| `title`    | Yes      | Article headline.                                                     |
| `slug`     | No       | URL slug. Falls back to a slugified filename if omitted.              |
| `excerpt`  | No       | Summary shown on cards, search results and metadata.                  |
| `date`     | No       | ISO format (`YYYY-MM-DD`). Invalid or missing dates never crash the site — they render as "Date unavailable" and sort after valid-dated articles. |
| `author`   | No       | Falls back to "Maine Dispatch Staff".                                 |
| `authorRole` | No     | Shown on Opinion & Analysis bylines.                                   |
| `category` | No       | One of: `maine`, `politics`, `business`, `technology`, `communities`, `coast`, `environment`, `food-culture`, `culture`, `travel`, `beauty-wellness`, `sports`, `opinion`. Falls back to `maine`. |
| `location` | No       | Town/city slug (see `/lib/locations.ts`).                              |
| `region`   | No       | Region slug (see `/lib/regions.ts`).                                   |
| `image`    | No       | Full HTTPS image URL (Unsplash is pre-approved) or a local `/images/...` path. Missing or malformed values fall back to a bundled placeholder — never a broken build. |
| `featured` | No       | Boolean. Featured articles are prioritized for the homepage lead.      |
| `breaking` | No       | Boolean. Adds a "Breaking" marker on the article page.                 |
| `tags`     | No       | List of tags. Optional — tag pages are generated dynamically from whatever tags exist across the archive. |

## How Content Is Organized

- **Homepage** (`app/page.tsx`) displays a curated selection of recent and featured stories across 16 distinct editorial sections (Lead Dispatch, Morning Wire, Across Maine, State & Policy, Working Maine, The Coast, North Woods, Communities, Maine Table, Travel, Beauty & Wellness, Sports, Night Shift, Opinion & Analysis, Dispatch Archive, Newsletter). **Homepage display limits are not publishing limits.**
- **Category archives** (`/category/[category]`) give complete, paginated access to every article in a section, with a layout tailored to that section (e.g. Coast uses a panoramic Atlantic-dark layout, Opinion uses an author-led minimal layout, Culture uses a dark Night Shift-style layout).
- **Local & regional archives** (`/local/[location]`) cover all 30+ towns and regions, from Portland to Aroostook County.
- **Tag archives** (`/tag/[tag]`) are generated dynamically from whatever tags exist in the content directory — no tag needs to be registered anywhere.
- **Search** (`/search` and `/api/search`) indexes every article's title, excerpt, category, location, region, tags and body text — not just homepage-featured stories.
- **Sitemap** (`/sitemap.xml`) and **robots.txt** (`/robots.txt`) are generated dynamically from the full article collection — no article is ever manually listed.

Every one of these surfaces scales to hundreds or thousands of articles without any source-code changes: pagination (12 articles per page, configurable in `lib/pagination.ts`) keeps every archive usable as it grows.

## Image Direction

Maine Dispatch's photography is documentary and northern — winter coastlines, foggy working harbors, forest roads, inland lakes, snow-covered small towns, mill towns, farms and public institutions across the state's interior and north. It deliberately avoids polished resort coastal imagery, repeated lighthouse postcards, luxury yacht photography and Acadia-only postcard views, which would make the site indistinguishable from a coastal tourism brochure. When adding new articles, choose images that reflect this documentary, statewide identity rather than a single seasonal or coastal aesthetic.

Remote images are loaded through Next.js Image and restricted to approved domains in `next.config.ts` (currently `images.unsplash.com`). Missing or malformed image URLs automatically fall back to a bundled local placeholder (`/public/images/placeholder-landscape.svg` or `placeholder-portrait.svg`) — this never breaks rendering, metadata generation or the production build.

## Project Structure

```text
app/                  Routes (App Router): homepage, article, category, local, tag,
                       search, archive, static pages, sitemap.ts, robots.ts, not-found.tsx
components/            Header, homepage sections, ArticleCard, Pagination, etc.
content/articles/      Every published article as a standalone Markdown file
lib/                   Content, date, pagination, search, metadata and SEO utilities
types/                 Shared TypeScript types
public/images/         Local fallback images
```

## Technology

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Markdown content via `gray-matter` + `react-markdown` + `remark-gfm`
- Lucide React icons
- No database, no CMS, no authentication, no paid APIs

## Design System

- **Palette:** deep pine, Atlantic blue, fog, paper and salt neutrals, with signal-red and dock-yellow used sparingly for labels and accents — never as a dominant color.
- **Typography:** Literata (serif) for headlines and editorial voice, Manrope (sans) for body and interface text, IBM Plex Mono for dispatch codes, edition labels and metadata.
- **Identity:** a statewide northern newsroom — spacious, documentary, and geographically expansive rather than compact or resort-coastal.
