# Broadsheet Portfolio

A single-page personal portfolio with an editorial **broadsheet-newspaper** aesthetic —
serif headlines, mono labels, column rules, a masthead, a film-grain overlay, and
numbered sections (§ 01–05). All content is data-driven, so you can make it your own by
editing a single file.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**,
**Framer Motion** (animation), and **Lenis** (smooth scrolling). Light/dark themes
included.

---

## Quick start

> Requires **Node.js 18.17+** (Node 20+ recommended) and a package manager (npm, pnpm, or yarn).

```bash
# 1. Install dependencies
npm install

# 2. Create your content file from the template (it's gitignored)
cp lib/data.example.ts lib/data.ts

# 3. Start the dev server
npm run dev
```

> **Why the copy step?** Your real content lives in `lib/data.ts`, which is **gitignored**
> so it never gets committed. The repo ships a placeholder template at
> `lib/data.example.ts`. The app imports `lib/data.ts`, so the build will fail until that
> file exists — see [Content & deployment](#content--deployment) for the full picture.

Open <http://localhost:3000> in your browser. The page hot-reloads as you edit.

### Available scripts

| Command         | What it does                                                       |
| --------------- | ------------------------------------------------------------------ |
| `npm run dev`   | Start the local development server (hot reload)                    |
| `npm run build` | Build the static site to `./out` (used by the Pages deploy)        |
| `npm run lint`  | Run ESLint via `next lint`                                         |

---

## Make it yours

**Almost everything you need to change lives in `lib/data.ts`** (your local copy of
[`lib/data.example.ts`](lib/data.example.ts)). It's the single source of truth for
all text, links, projects, skills, and experience. Replace the placeholder values there
with your own — the components read from it automatically.

A few things to update:

1. **`lib/data.ts`** — your name, role, statement, email, phone, social links, projects,
   skills, work history, and education.
2. **Résumé** — either set `site.resume.href` in `lib/data.ts` to an **external URL**
   (e.g. a Google Drive / Dropbox link — keeps the repo clean), or drop a file in
   `public/` and point `href` at it. Note: files committed to `public/` are downloadable
   from the published site **and** present in the repo. See [`public/README.md`](public/README.md).
3. **Default theme** — set `site.theme` to `"light"`, `"dark"`, or `"system"` in
   `lib/data.ts`.
4. **Colors & fonts** — tweak the color tokens in [`app/globals.css`](app/globals.css)
   and the fonts in [`app/layout.tsx`](app/layout.tsx) / [`tailwind.config.ts`](tailwind.config.ts).
5. **Clock & timezone** — `site.clock` in `lib/data.ts` controls the live clock in the nav.

You generally won't need to touch the component files unless you want to change layout or
behavior.

---

## Content & deployment

This repo is set up so you can **publish your real portfolio while keeping the source
clean** — anyone who clones or browses the repo sees only placeholders.

How it works:

- `lib/data.ts` (your real content) is **gitignored** — never committed.
- `lib/data.example.ts` (placeholders) **is** committed, as a template.
- The site is published to **GitHub Pages** by a GitHub Actions workflow
  ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). At build time the
  workflow recreates `lib/data.ts` from an **encrypted repository secret**, builds a
  static export, and deploys it.

So the **live site shows your real content**, while the **repository source stays
template-clean**. (The real content is, of course, visible on the live website itself —
that's the point — and is embedded in the compiled JS the workflow publishes. This setup
keeps it out of your *source*, not off the public internet.)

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

   In your repo on GitHub: **Settings → Secrets and variables → Actions → New repository
   secret**. Name it **`DATA_TS_B64`** and paste the value.

2. **Enable Pages from Actions.** **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.

3. **Push to `main`.** The workflow builds and deploys automatically. Your site goes live
   at `https://<your-username>.github.io/<repo-name>/`.

The workflow derives the base path from the repo name automatically, so asset URLs work
under the `/<repo-name>/` subpath with no manual config.

### Updating content later

Edit `lib/data.ts` locally, preview with `npm run dev`, then **refresh the `DATA_TS_B64`
secret** with the new base64 (step 1 above) and push (or re-run the workflow from the
**Actions** tab). The secret is the source of truth for what the live site shows.

> **Custom domain or user site?** If you deploy to a `<username>.github.io` repo or a
> custom domain (served at the root), remove `BASE_PATH` / `NEXT_PUBLIC_BASE_PATH` from
> the workflow's build step so no subpath prefix is added.

> **Prefer Vercel instead?** Vercel auto-detects Next.js and needs no `output: 'export'`
> or base path. You'd still inject `lib/data.ts` (e.g. via an env var or by committing it
> to a private repo). GitHub Pages is the configured default here.

---

## Using this as a template

Forking this for your own portfolio? You **do not need the `DATA_TS_B64` secret to run or
develop** — just `cp lib/data.example.ts lib/data.ts`, edit it, and `npm run dev`. Secrets
are never copied to forks, so this repo's secret never reaches you (and yours stays
private to your repo).

The gitignored-`data.ts` + secret setup exists only to keep real content **out of the
committed source**. If you don't care about that — your portfolio content is public
anyway — the simpler path is:

1. Remove `/lib/data.ts` from [`.gitignore`](.gitignore) so it's committed normally.
2. In [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), delete the
   **"Restore site content"** step (the build then uses your committed `data.ts` directly).
3. Deploy with no secret — just enable **Pages → Source: GitHub Actions** and push.

Either way, update the [`LICENSE`](LICENSE) copyright line to your own name.

---

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions: build + deploy to Pages
├── app/                    # Next.js App Router: shell, page, global styles
│   ├── layout.tsx          # Root layout: fonts, metadata, no-flash theme script
│   ├── page.tsx            # Home page — composes all sections in order
│   └── globals.css         # Global styles, color tokens, utilities, grain overlay
├── components/             # All UI components (see table below)
├── lib/
│   ├── data.example.ts     # ★ Content template (committed) — copy to data.ts
│   └── data.ts             # ★ Your real content (gitignored, not in repo)
├── public/                 # Static assets served at the site root
├── tailwind.config.ts      # Tailwind theme: colors, fonts, animations
├── next.config.mjs         # Next.js config (static export + base path)
├── tsconfig.json           # TypeScript config (incl. the @/* path alias)
└── postcss.config.mjs      # PostCSS (Tailwind + Autoprefixer)
```

### What each file does

#### App shell — `app/`

| File                                         | Purpose                                                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [`app/layout.tsx`](app/layout.tsx)           | Root layout. Loads Google fonts (Fraunces, Hanken Grotesk, JetBrains Mono), sets page metadata from `data.ts`, and injects an inline script that applies the saved/system theme **before paint** so there's no flash of the wrong colors. |
| [`app/page.tsx`](app/page.tsx)               | The home page. Composes every section in order: Hero → About → Work → Skills → Experience → Contact → Footer, plus the background, smooth-scroll, scroll-progress, and nav. |
| [`app/globals.css`](app/globals.css)         | Global CSS: light/dark color tokens (as RGB channels so Tailwind opacity modifiers work), the film-grain overlay, Lenis smooth-scroll styles, reduced-motion handling, and the `.mono-label` / `.link-underline` utilities. |

#### Content — `lib/`

| File                                           | Purpose                                                                                                   |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`lib/data.example.ts`](lib/data.example.ts)   | **Committed content template** with placeholders. Copy it to `lib/data.ts`. This is what people who clone the repo see. |
| `lib/data.ts`                                  | **Your real content** and the single source of truth the app imports — site/nav/footer, profile, hero, about, projects, skills, experience, education, contact. **Gitignored**, so it's not committed; CI restores it from the `DATA_TS_B64` secret. |

#### Components — `components/`

| File                                                         | Purpose                                                                                          |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [`components/Nav.tsx`](components/Nav.tsx)                   | Fixed header. Hides on scroll-down, shows on scroll-up; includes a live timezone clock, résumé download, theme toggle, and a mobile menu. |
| [`components/Hero.tsx`](components/Hero.tsx)                 | Landing section. Masked-line name reveal with a subtle parallax/fade as you scroll.              |
| [`components/About.tsx`](components/About.tsx)              | About section with a large drop-cap intro paragraph and a stats "ledger."                        |
| [`components/Work.tsx`](components/Work.tsx)                | Projects as an accordion list (one open at a time; the `featured` project opens by default).      |
| [`components/Skills.tsx`](components/Skills.tsx)            | An edge-to-edge marquee ticker of skills plus a grouped skills list.                              |
| [`components/Experience.tsx`](components/Experience.tsx)    | Work history as a ledger, followed by an education block.                                          |
| [`components/Contact.tsx`](components/Contact.tsx)          | Contact "colophon": email, phone, social links, location, and languages.                          |
| [`components/Footer.tsx`](components/Footer.tsx)            | Footer with an auto-updating copyright year.                                                       |
| [`components/Section.tsx`](components/Section.tsx)          | Reusable section wrapper that renders the kicker, § number, and title shared across sections.      |
| [`components/Reveal.tsx`](components/Reveal.tsx)            | Framer Motion animation primitives: `Reveal`, `StaggerGroup`, `StaggerItem`, and `MaskLine`.       |
| [`components/Background.tsx`](components/Background.tsx)    | Faint fixed vertical column rules behind the content.                                              |
| [`components/SmoothScroll.tsx`](components/SmoothScroll.tsx)| Initializes Lenis smooth scrolling and routes in-page anchor links through it (disabled under reduced-motion). |
| [`components/ScrollProgress.tsx`](components/ScrollProgress.tsx)| Thin progress bar at the top of the viewport that tracks scroll position.                      |
| [`components/ThemeToggle.tsx`](components/ThemeToggle.tsx)  | Light/dark toggle button; persists the choice to `localStorage`.                                   |

#### Config

| File                                           | Purpose                                                                                |
| ---------------------------------------------- | -------------------------------------------------------------------------------------- |
| [`tailwind.config.ts`](tailwind.config.ts)     | Tailwind theme: custom color tokens, the three font families, the marquee animation, and the editorial easing curve. |
| [`next.config.mjs`](next.config.mjs)           | Next.js config: static export (`output: 'export'`) and the GitHub Pages base path.      |
| [`tsconfig.json`](tsconfig.json)               | TypeScript configuration, including the `@/*` import alias mapped to the project root.  |
| [`postcss.config.mjs`](postcss.config.mjs)     | PostCSS plugins (Tailwind CSS + Autoprefixer).                                          |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | GitHub Actions workflow that restores content from the secret, builds the static export, and deploys it to GitHub Pages. |
| [`.gitignore`](.gitignore)                     | Files Git should ignore (`node_modules`, `.next`, `out`, `lib/data.ts`, env files, etc.). |

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` throughout — animations and smooth scrolling are
  disabled when the user requests reduced motion.
- Theme is applied before first paint to avoid a flash of incorrect colors.
- Fonts are loaded via `next/font` with `display: swap`.

---

## License

Released under the [MIT License](LICENSE).
