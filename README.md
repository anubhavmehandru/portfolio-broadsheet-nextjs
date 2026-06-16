# Broadsheet Portfolio

A single-page developer portfolio with an editorial **broadsheet-newspaper** aesthetic —
serif headlines, a masthead, numbered sections (§ 01–05), column rules, and a film-grain
overlay. Every word, link, project, and stat on the page renders from **one config file**
([`lib/data.ts`](lib/data.example.ts)), so you can make it yours in a few minutes without
touching the components.

🔗 **Live demo:** <https://anubhavmehandru.github.io/portfolio-broadsheet-nextjs/>

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-20232a?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-0055FF?logo=framer&logoColor=white)
![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-success?logo=githubpages&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ What you get

- **Config-driven** — all content (text, projects, experience, skills, links, theme) lives
  in a single typed [`lib/data.ts`](lib/data.example.ts). The components read from it; you
  rarely touch anything else.
- **Type-safe content** — TypeScript catches typos and missing fields before they ship.
- **Dark / light mode** with the visitor's choice remembered across visits, and a no-flash
  theme script that applies the right colors *before* first paint.
- **Motion & polish** — masked-line name reveal, scroll parallax, a project accordion,
  count-style stat ledger, an edge-to-edge skills marquee, a scroll-progress bar, and
  buttery smooth scrolling via Lenis.
- **Responsive** — hide-on-scroll nav, a mobile menu sheet, and reflowing editorial grids
  from phone to large monitor.
- **Accessible** — semantic HTML, inline SVG icons, keyboard-friendly, AA-minded contrast,
  and full `prefers-reduced-motion` support (animations and smooth scroll disable cleanly).
- **Clean-source publishing** — your *real* content can stay out of the committed source
  while the *live site* still shows it. Anyone who clones the repo sees only placeholders.
  (See [Deploying](#-deploying).)

> **Note:** unlike a plain static site, this is a Next.js app — it has a build step
> (`npm run build`) and dependencies (`npm install`). The payoff is the type-safe config,
> the App Router, and first-class animation tooling.

---

## 🗂 Project structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml      → GitHub Actions: build + deploy to Pages
├── app/                    → Next.js App Router (shell, page, global styles)
│   ├── layout.tsx          → fonts, metadata, no-flash theme script (rarely edited)
│   ├── page.tsx            → composes the sections in order (rarely edited)
│   └── globals.css         → color tokens, grain overlay, utilities (edit to restyle)
├── components/             → the UI pieces app.tsx-style; render from data.ts (don't edit)
├── lib/
│   ├── data.example.ts     → ALL content + theme template  ← copy this to data.ts
│   └── data.ts             → YOUR content (gitignored, not in the repo)
├── public/                 → static files served at the site root (put resume.pdf here)
├── tailwind.config.ts      → theme tokens: colors, fonts, animations
├── next.config.mjs         → Next.js config (static export + Pages base path)
├── tsconfig.json           → TypeScript config (incl. the @/* import alias)
├── postcss.config.mjs      → PostCSS (Tailwind + Autoprefixer)
└── LICENSE                 → MIT license
```

**You only edit `lib/data.ts`.** The `components/` read it and build every section; the
`app/` shell wires fonts and theme; `globals.css` / `tailwind.config.ts` only control the
look.

<details>
<summary><strong>What each file does (deeper reference)</strong></summary>

| File | Purpose |
| --- | --- |
| [`app/layout.tsx`](app/layout.tsx) | Loads Google fonts (Fraunces, Hanken Grotesk, JetBrains Mono), sets page metadata from `data.ts`, and injects an inline script that applies the saved/system theme before paint (no flash). |
| [`app/page.tsx`](app/page.tsx) | Home page. Composes the sections in order: Hero → About → Work → Skills → Experience → Contact → Footer, plus background, smooth-scroll, scroll-progress, and nav. |
| [`app/globals.css`](app/globals.css) | Light/dark color tokens (RGB channels so Tailwind opacity modifiers work), the film-grain overlay, Lenis styles, reduced-motion handling, and the `.mono-label` / `.link-underline` utilities. |
| [`components/Nav.tsx`](components/Nav.tsx) | Fixed header: hide-on-scroll, live timezone clock, résumé download, theme toggle, mobile menu. |
| [`components/Hero.tsx`](components/Hero.tsx) | Masked-line name reveal with parallax/fade on scroll. |
| [`components/About.tsx`](components/About.tsx) | Drop-cap intro paragraph + the stats ledger. |
| [`components/Work.tsx`](components/Work.tsx) | Projects as an accordion (one open at a time; the `featured` project opens by default). |
| [`components/Skills.tsx`](components/Skills.tsx) | Edge-to-edge marquee ticker + the grouped skills list. |
| [`components/Experience.tsx`](components/Experience.tsx) | Work history ledger + the education block. |
| [`components/Contact.tsx`](components/Contact.tsx) | Email, phone, social links, location, and languages. |
| [`components/Footer.tsx`](components/Footer.tsx) | Footer with an auto-updating copyright year. |
| [`components/Section.tsx`](components/Section.tsx) | Shared wrapper that renders each section's kicker, § number, and title. |
| [`components/Reveal.tsx`](components/Reveal.tsx) | Framer Motion primitives: `Reveal`, `StaggerGroup`, `StaggerItem`, `MaskLine`. |
| [`components/Background.tsx`](components/Background.tsx) | Faint fixed vertical column rules. |
| [`components/SmoothScroll.tsx`](components/SmoothScroll.tsx) | Lenis smooth scrolling + anchor-link routing (off under reduced-motion). |
| [`components/ScrollProgress.tsx`](components/ScrollProgress.tsx) | Top progress bar tracking scroll position. |
| [`components/ThemeToggle.tsx`](components/ThemeToggle.tsx) | Light/dark toggle; persists the choice to `localStorage`. |

</details>

---

## 🚀 Quick start

> Requires **Node.js 18.17+** (Node 20+ recommended) and npm (or pnpm/yarn).

```bash
# 1. Install dependencies
npm install

# 2. Create your content file from the template (it's gitignored)
cp lib/data.example.ts lib/data.ts

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000> — the page hot-reloads as you edit `lib/data.ts`.

> **Why the copy step?** Your real content lives in `lib/data.ts`, which is **gitignored**
> so it never gets committed. The repo ships a placeholder template at
> `lib/data.example.ts`, and the app imports `lib/data.ts` — so the build fails until that
> file exists. This is what keeps your source clean; see [Deploying](#-deploying).

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server (hot reload). |
| `npm run build` | Build the static site to `./out` (what the Pages deploy ships). |
| `npm run lint` | Run ESLint via `next lint`. |

---

## 📝 How to make it your own (every field explained)

Everything below lives in [`lib/data.ts`](lib/data.example.ts). Edit a value → save →
refresh. The fields are typed, so your editor autocompletes them and flags mistakes.

### `site` — global chrome

| Field | What it does |
| --- | --- |
| `theme` | Default mode new visitors see: `"light"`, `"dark"`, or `"system"`. |
| `brand` | The wordmark shown at the top-left of the nav. |
| `resume.label` / `resume.href` | The résumé link text and its target. Point `href` at a file in `public/` (e.g. `` `${basePath}/resume.pdf` ``) or an external URL. See [Résumé](#-résumé). |
| `clock.timezone` / `clock.label` | The live clock in the nav — an IANA timezone (e.g. `"America/Toronto"`) and a short label (e.g. `"EST"`). |
| `masthead.left/center/right` | The three-up newspaper masthead strip above the hero. |
| `nav[]` | Top menu items, each `{ href: "#section-id", n: "01", label: "Index" }`. Remove an item to drop it from the menu. |
| `footer.left/center/right` | Footer line. `{year}` inside `left` is replaced with the current year automatically. |

### `profile` — your basics

`name`, `role`, `location`, `email`, `phone`, `github`, `linkedin`. Used across the hero,
contact section, page metadata, and the social links.

### `hero` — the big opening

| Field | What it does |
| --- | --- |
| `firstName` / `lastName` | The giant masked-reveal title. |
| `lastNameItalic` | `true` renders the last name in italic. |
| `disciplineLabel` / `roleSub` | Small labels under the title — your discipline and a short skills line. |
| `statementLabel` / `statement` | Your one- or two-sentence elevator pitch. |
| `ctaPrimary` / `ctaSecondary` | The buttons — each `{ label, href }`. Use a `#section` id, or `site.resume.href` style links. |
| `availability` | Text shown next to the pulsing accent dot (e.g. "Currently open to roles"). |

### `about` — section 01

`kicker`, `intro` (its **first letter becomes a large drop-cap**, so start strong),
`philosophy` (a second paragraph), and `stats[]` — each `{ value, label }`, shown as a
ledger of figures.

### `work` — section 02 (projects)

`kicker`, `title`, and `projects[]`. Copy a `{ }` block to add a project:

| Field | What it does |
| --- | --- |
| `title` / `org` / `period` | Project name, the org/course, and the dates. |
| `summary` | One-line context, shown when the row is expanded. |
| `highlights[]` | Numbered bullet points of what you did. |
| `tags[]` | Small labels shown under the project. |
| `featured` | `true` opens this project by default and adds a "Flagship" mark. |
| `links` | `{ github?, demo? }` — leave a key out to hide that button. |

### `skills` — section 03

`kicker`, `title`, and `groups[]` — each `{ label, items[] }`. The scrolling **marquee
ribbon** near the top of the section is built automatically from all the items.

### `record` — section 04 (experience + education)

- `experience[]` — copy a `{ }` block per job: `role`, `company`, `location`, `period`,
  and a `points[]` list.
- `education` — `school`, `location`, `degree`, `period`, `gpa`, and a `coursework[]`
  list.
- `labels` — the small captions (`education`, `coursework`, `gpaPrefix`).

### `contact` — section 05

`titleLead` / `titleItalic` / `titleTail` form the big headline (the italic word is
accent-colored). Plus `directLabel`/`phoneLabel`/etc. captions, `socials[]`
(`{ label, href }`), and `languages[]`.

---

## 📄 Résumé

The résumé link points at `site.resume.href`. Two ways to wire it up:

1. **External URL (keeps the repo clean):** set `href` to a Google Drive / Dropbox link.
2. **A file in `public/`:** drop e.g. `public/resume.pdf` and set
   `` href: `${basePath}/resume.pdf` ``. ⚠️ Files committed to `public/` are downloadable
   from the live site **and** present in the repo.

> If `href` points at a file that doesn't exist, the "Résumé" buttons will 404 — that's the
> only thing that breaks if you skip this. See [`public/README.md`](public/README.md).

---

## 🎨 Theme, colors & fonts

- **Default mode:** `site.theme` in `lib/data.ts` (`"light"` / `"dark"` / `"system"`).
- **Accent & palette:** edit the design tokens at the top of
  [`app/globals.css`](app/globals.css) — `--c-signal` is the accent; `--c-paper`,
  `--c-ink`, `--c-rule`, etc. set surfaces and text, with a separate set under `.dark`.
- **Fonts:** loaded via `next/font` in [`app/layout.tsx`](app/layout.tsx) and mapped to
  `display` / `sans` / `mono` families in [`tailwind.config.ts`](tailwind.config.ts).
  Swap the imports and the family tokens to change typefaces.

---

## 🌐 Deploying

This repo is set up so you can **publish your real portfolio while keeping the source
clean** — anyone who clones or browses the repo sees only placeholders.

**How it works**

- `lib/data.ts` (your real content) is **gitignored** — never committed.
- `lib/data.example.ts` (placeholders) **is** committed, as a template.
- A GitHub Actions workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml))
  rebuilds `lib/data.ts` from an **encrypted repository secret** at build time, runs a
  static export, and deploys it to **GitHub Pages**.

So the **live site shows your real content**, while the **repository source stays
template-clean**. (The content is, of course, visible on the live site and embedded in the
compiled JS the workflow publishes — this keeps it out of your *source*, not off the
internet.)

### One-time setup

1. **Create the content secret.** Encode your local `lib/data.ts` as base64 and copy it:

   **Windows (PowerShell):**
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("lib/data.ts")) | Set-Clipboard
   ```
   **macOS / Linux:**
   ```bash
   base64 -w0 lib/data.ts | pbcopy   # or: base64 -i lib/data.ts
   ```

   On GitHub: **Settings → Secrets and variables → Actions → New repository secret** →
   Name `DATA_TS_B64`, paste the value.

2. **Enable Pages from Actions.** **Settings → Pages → Source: GitHub Actions**.

3. **Push to `main`.** The workflow builds and deploys automatically. Your site goes live
   at `https://<your-username>.github.io/<repo-name>/`. The workflow derives the base path
   from the repo name, so asset URLs work under the `/<repo-name>/` subpath with no manual
   config.

> If your first push happened **before** you added the secret, that run fails by design
> (its "Restore site content" step has nothing to read). Just **re-run it** from the
> **Actions** tab once the secret exists — that earlier red ❌ is harmless history.

### Updating content later

Edit `lib/data.ts` locally, preview with `npm run dev`, then **refresh the `DATA_TS_B64`
secret** with new base64 (step 1) and re-run the workflow (push, or **Actions → Re-run all
jobs**). The secret is the source of truth for what the live site shows.

> **Custom domain or user site?** If you deploy to a `<username>.github.io` repo or a
> custom domain (served at the root), remove `BASE_PATH` / `NEXT_PUBLIC_BASE_PATH` from the
> workflow's build step so no subpath prefix is added.

> **Prefer Vercel?** It auto-detects Next.js and needs no `output: 'export'` or base path.
> You'd still supply `lib/data.ts` (env var or a private repo). GitHub Pages is the default
> here.

---

## 🧰 Using this as a template

Forking this for your own portfolio? You **don't need the `DATA_TS_B64` secret to run or
develop** — just `cp lib/data.example.ts lib/data.ts`, edit it, and `npm run dev`. Secrets
are never copied to forks, so this repo's secret never reaches you (and yours stays private
to your repo).

The gitignored-`data.ts` + secret setup exists only to keep real content **out of the
committed source**. If you don't care about that — your portfolio content is public anyway
— the simpler path is:

1. Remove `/lib/data.ts` from [`.gitignore`](.gitignore) so it's committed normally.
2. Delete the **"Restore site content"** step in
   [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (the build then uses your
   committed `data.ts` directly).
3. Deploy with no secret — enable **Pages → Source: GitHub Actions** and push.

Either way, update the [`LICENSE`](LICENSE) copyright line to your own name.

---

## 📄 License

Released under the [MIT License](LICENSE) — free to reuse the structure for your own
portfolio.
