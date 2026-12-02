# Kevin Oh — [kevinoh.me](https://kevinoh.me)

Hugo site with a Tailwind (v4) + Vite asset build.

## Layout
- `content/`, `data/`, `themes/aflashyrhetoric-theme/` — Hugo source
- `src/main.js` — Vite entry: `src/input.css` (Tailwind) + `src/js/*`
- `static/` — copied verbatim by Hugo. Vite writes `static/js/app.js` and
  `static/css/styles.css` here; those are gitignored.
- `public/` — Hugo output, gitignored. During deploy it is a git worktree of
  the `main` branch, which GitHub Pages serves.

## Templates

All templates live in `themes/aflashyrhetoric-theme/layouts/` (paths below are
relative to it). There is no root `layouts/` folder. Every page template is a
**full HTML document**: there is no shared `baseof.html`, so each one has its
own `<head>` and stylesheet link and pulls in the header/footer partials itself.

### Pages — which template renders which URL

| Template | Renders | Content source | When it shows up |
|---|---|---|---|
| `index.html` | `/` (homepage) | `content/_index.md` (title only) | Always. A thin wrapper (head, color button, GTM) around `partials/pages/home.html`. |
| `section/posts.html` | `/posts/` | `content/posts/_index.md` | Lists every page in the `posts` section. |
| `posts/single.html` | `/posts/<slug>/` | `content/posts/*.md` | One per post **not** marked `draft: true` (13 of 31 right now). |
| `projects/list.html` | `/projects/` | `content/projects/_index.md` + `data/projects/*.toml` | Two card grids from the **data files**: active projects, then `archived = true` ones. `hidden = true` hides a project from both. |
| `projects/single.html` | `/projects/<name>/` | `content/projects/*.md` + matching `data/projects/*.toml` | One per project page. Header (image, name, tagline) comes from the data file whose `name` matches the page title; the body is the Markdown. If no data file matches, the page renders empty. |
| `scrawls/list.html` | `/scrawls/` | `content/scrawls/_index.md` | Shows the section's own Markdown body (the child-page loop is commented out). |
| `scrawls/single.html` | `/scrawls/<slug>/` | `content/scrawls/*.md` | One per scrawl. |
| `section/about.html` | `/about/` | `content/about/_index.md` | The about page (it is a *section* because it uses `_index.md`). |
| `404.html` | `/404.html` | – | Served by GitHub Pages for any missing URL. |

Generated without a template of ours: `/index.xml` and per-section RSS feeds,
`/sitemap.xml`, and `/tags/` + `/categories/` (RSS only — there is no HTML
taxonomy template, which is the `found no layout file ... "taxonomy"` warning
in the build output).

### Partials — pieces included by the pages above

| Partial | What it is | Used by |
|---|---|---|
| `partials/pages/home.html` | Homepage body: hero box, post list, project thumbnail grid (from `data/projects`, non-archived) | `index.html` |
| `partials/components/app-logo.html` | The SVG frame drawn around "kevin oh" by the hero animation | `pages/home.html` |
| `partials/modules/header-dev.html` | Top navbar (about / projects / blog) | every page except 404 |
| `partials/modules/footer-dev.html` | Footer links, gradient highlight bar, **and the `<script>` tags for `/js/app.js`** — a page without this partial gets no JS | every page except 404 |
| `partials/debug/template-label.html` | Purple `↳ path/to/template.html` label naming the template that rendered a section. Only shown under `hugo server`; delete its `if`/`end` to show it in builds too | every page |
| `partials/components/app-card.html` | — | **unused** |
| `partials/components/breadcrumbs.html` | — | **unused** |
| `partials/modules/header-dev-differs-with-home.html` | — | **unused** |
| `partials/templates/api-base.html` | — | **unused** |

### Shortcodes — usable inside Markdown content

| Shortcode | Usage |
|---|---|
| `shortcodes/span.html` (ours) | `{{< span class="x" content="y" >}}` → `<span class="x">y</span>` |
| `youtube`, `figure` (built into Hugo) | e.g. `{{< youtube id="keM_yDiKF-c" >}}` |

### Data

`data/projects/*.toml` — one file per project (`name`, `filename`,
`thumbnail`, `thumbnail2`, `tagline`, `description`, `archived`, `hidden`).
Drives the homepage project grid, `/projects/`, and the header of each project
page. Adding a project = a data file **and** a `content/projects/<filename>.md`.

To see which templates a build actually used: `hugo --templateMetrics --renderToMemory`.

## Branches
- `develop` — source (default branch)
- `main` — built site only, written by `deploy.sh`. Don't edit by hand.

## Dev
```sh
brew bundle          # hugo
nvm use              # Node 24
npm install
npm run dev          # vite watch + hugo server → http://localhost:1313
```

## Deploy
Commit your changes, then `npm run deploy` (or `./deploy.sh`). Make sure the
GitHub Pages setting points at the `main` branch.
