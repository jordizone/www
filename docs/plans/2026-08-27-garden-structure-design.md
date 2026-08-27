# Digital Garden Structure — Design

## Context

jordi.zone is a personal "digital garden": travel bookmarks (in progress), a book list, and a place to craft/collect UI components to copy (Pinterest/Twitter-style inspiration, but built live). The question was whether to keep it all in one app or split the component playground into its own project on a subdomain.

**Decision: one app.** There's no concrete pain today — no clutter complaints, no broken builds from experiments. Astro ships zero JS per page by default, so a heavy lab demo can't slow down the travels page. Splitting later is cheap if `/lab` ever genuinely outgrows the site; splitting now duplicates layouts, styles, config, and deploys to solve a problem that doesn't exist. Split when it hurts, not before.

## Structure

One Astro 6 app (current stack: Keystatic, content collections, React islands, Tailwind 4, Cloudflare). Three garden areas as siblings of what already exists:

### /travels
Already in progress. Unchanged.

### /books
Promote from static page to a content collection:
- `src/content/books/` — one entry per book (title, author, status: reading/read/want, notes, cover image)
- Register in `src/content.config.ts` like the existing `travels` collection
- Add to `keystatic.config.ts` so entries are managed in the same admin UI

### /lab (new)
The component playground — live demos + copyable code:
- `src/content/lab/` — one MDX file per component (frontmatter: title, date, tags; body: the live demo + prose)
- `src/components/lab/` — the actual demo components (React or Astro), isolated in their own folder so they're importable from MDX and reusable anywhere on the site
- Each entry page renders the component live (`client:visible` island) followed by its source in a code fence — selectable to copy, no copy button in v1
- `/lab` index: simple grid of cards linking to each entry

## What's deliberately skipped

- No subdomain, no separate repo, no monorepo
- No Storybook / CodeSandbox embeds
- No copy-to-clipboard button (code fence is selectable; add later if missed)
- **Split signal:** if `/lab` ever needs its own framework or regularly breaks the main build, move it out then — easy because demos are already isolated in `src/components/lab/`

## Error handling / verification

Static site: content collection schemas validate at build time — that is the error handling. Verify with `npm run build` and eyeballing pages in `npm run dev`.

## Implementation steps (high level)

1. Books collection: schema in `content.config.ts`, Keystatic config, `/books` page reads the collection
2. Lab skeleton: `src/content/lab/` collection + schema, `/lab/index.astro` grid, `/lab/[slug].astro` entry layout
3. First lab entry: migrate or create one component as the proving example (demo file in `src/components/lab/` + MDX entry showing it live with its code)
