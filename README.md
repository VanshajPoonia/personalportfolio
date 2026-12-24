# vanshajpoonia.com

Personal site for Vanshaj Poonia, full stack and AI developer.

Live: <https://vanshajpoonia.com>
GitHub: <https://github.com/VanshajPoonia>

## What this is

A portfolio built like an instrument panel: **each project is a channel with a
lamp, a reading and a calibration date.** Product screenshots and schematics
lead. Engraved legends, pilot lamps and one rotary selector frame them.

The other governing rule is that nothing on the site claims more than the
evidence supports. Build status and deployment status are separate fields.
Open-source contributions record their real merge state. A project with no
working deployment says so rather than offering a dead button. The research page
says the study is unpublished and has no results, because it is and it does not.

## Sections

| Route | What lives there |
| --- | --- |
| `/` | Hero, selected work, engineering spectrum, and previews of everything else |
| `/work` | Every project, filterable via `?filter=` |
| `/work/[slug]` | Long-form case studies for the four flagship projects |
| `/experience` | Roles, current and past, mirroring LinkedIn |
| `/open-source` | Authored pull requests to other people's projects, grouped by project, with verified status |
| `/research` | One in-progress, unpublished study, described without a result |
| `/about` | Background, a compact "now" block, and grouped tools |
| `/workbench` | Developer notebook, plus the incubator of unbuilt design studies |
| `/workbench/[slug]` | Individual notes |
| `/workbench/incubator/[slug]` | Individual design studies |
| `/archive` | Earlier work, one entry per project family |

Every V2 route redirects to its successor. The map is in `next.config.mjs` with
a comment explaining each decision.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, `next-themes`,
`lucide-react`, Vercel Analytics. That is the whole dependency list, and it is
short on purpose: the command palette, filters, diagrams, and status badges are
all hand-written rather than pulled in.

## Content architecture

All content is typed data under `lib/data/`. Pages are views over it, never a
second copy of it.

| File | Owns |
| --- | --- |
| `site.ts` | Identity, navigation, positioning copy, social links |
| `projects.ts` | Every project and archive entry, plus the filter logic |
| `case-studies.tsx` | Long-form case-study bodies, keyed by project slug |
| `experience.ts` | Roles (LinkedIn is the source of truth), education, skill groups |
| `open-source.json` | One line per pull request: title, verified status, date, size and commit |
| `open-source.ts` | Upstream projects, write-ups, and the grouping and counts built from the JSON file |
| `workbench.ts` | Notebook entries |
| `blueprints.ts` | Incubator design studies |
| `research.ts` | The in-progress study, its protocol, and what is not yet published |

### Adding a project

1. Add an entry to `projects` in `lib/data/projects.ts`.
2. Set `status` (is it still being worked on) and `deployment` (can a stranger
   open it) independently. Use `deployment.note` to explain anything that is not
   plainly `live`.
3. Add a screenshot to `public/work/` as WebP and reference it in `media`, with
   real alt text. If there is no honest screenshot, use a `diagram` instead and
   add its stages to `components/work/project-diagram.tsx`. Do not invent a
   product UI.
4. Set `featured: true` only if it belongs in the homepage's four.
5. For a case study, set `caseStudy: true` and add a matching key to
   `caseStudies` in `lib/data/case-studies.tsx`.

Sitemap, command palette, homepage, filters, and the spectrum section all read
from that one entry.

### Updating open-source contributions

The pull requests are a checked list and not a live feed, so a status cannot
silently rot into a lie. Two files hold them:

- `lib/data/open-source.json` has the facts, one pull request per line, and the
  date they were `verified`. `diff` is added lines, removed lines and files.
  `date` is the merge date, or the opening date while it is open.
- `lib/data/open-source.ts` has the words: the projects, the write-ups and the
  six write-ups shown at the top of the page.

Titles in the JSON file are written by hand. Say in plain words what the change
does. `commit` is the commit the change landed as. Set `merge` when that is a
maintainer's merge commit, which names my branch and not me. `host` is set to
`gitlab` for GitLab.

Before publishing a change, check each pull request again and update `verified`:

```bash
gh api repos/OWNER/REPO/pulls/NUMBER \
  -q '[(.number|tostring), .state, (.merged|tostring), (.additions|tostring), (.deletions|tostring), .merge_commit_sha] | @tsv'
```

Never list a fork as a contribution. Label an unmerged pull request `open`, and
drop one that was closed without merging. To find new pull requests to add:

```bash
gh search prs --author VanshajPoonia --limit 1000 -- -user:VanshajPoonia
```

Each repository belongs to a project in `upstreamProjects`. Add an entry to
`writeUps` only when the problem and the fix are worth a paragraph; the rest
show as one line with their diff size. The docs pull requests from before 2026
get their project names from `earlierNames` and stay out of the headline counts.

The build fails when a repository has no project, a project has no pull
requests, a merged one has no commit or a row is still marked `new`, which means
its title has not been written yet.

### Updating experience

`experience` in `lib/data/experience.ts` mirrors the Experience section of the
LinkedIn profile. Change LinkedIn first, then copy titles, dates and employment
type across.

### Verifying project links

`projectsLastVerified` in `lib/data/projects.ts` is a promise that every
deployment URL was opened by hand. Re-check it when you touch that file.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint       # ESLint
pnpm typecheck  # tsc --noEmit
pnpm build      # production build
pnpm start      # serve the production build
```

There is no test suite; the site is static content with a handful of client
components, and correctness here means the links resolve and the claims are
true. Run `pnpm lint && pnpm typecheck && pnpm build` before pushing, then open
the built site and click through it.

`pnpm-lock.yaml` is what Vercel installs from. If `package.json` changes, commit
the regenerated lockfile with it.

## Layout

```
app/           routes, metadata, sitemap, robots, error and 404 pages
components/
  layout/      Container, Section, SectionHeader, PageHeader
  home/        homepage sections
  work/        project cards, diagrams, filters, case-study nav
  ui/          status badges, external links, tech lists
lib/data/      all content
public/work/   project screenshots (WebP)
docs/          architecture and contribution notes
```

## Conventions

- Four greys and one amber lamp. Amber marks a state or the one primary key,
  never a border, heading or link.
- No shadow, blur, glow or gradient. Depth comes from plates and seams.
- Archivo for everything, condensed for legends. Real code uses the system
  monospace.
- Motion is the instrument's own: the selector clicks to each detent, lamps
  warm up, schematics draw in once. All of it stands down under
  `prefers-reduced-motion`. The full system is in DESIGN.md.
- Planned features live in a "what's next" section, never in "what I built".
