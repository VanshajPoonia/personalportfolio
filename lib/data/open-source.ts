/**
 * Open-source contributions to codebases I did not write.
 *
 * Every entry below is a pull request I authored. Forks are not contributions
 * and do not appear here. Statuses were re-checked against the GitHub API on
 * `contributionsLastVerified`; if a status has since changed, the label is the
 * thing that is out of date, not the work.
 *
 * Pull requests that were closed without merging are left out. Everything
 * merged or still open since 2026 is listed. The ones worth a paragraph carry a
 * `writeUp`; the rest show as one line with their diff size.
 */

export const contributionsLastVerified = "2026-11-26"

export type ContributionStatus = "merged" | "open"

export interface UpstreamProject {
  /** Anchor on the open source page. */
  slug: string
  name: string
  /** What the project is, for a reader who has never heard of it. */
  about: string
  /** Every repository I have a pull request in, owner/name. */
  repos: string[]
  /** Set when the project invited me into its GitHub org. */
  membership?: string
}

export interface Contribution {
  id: string
  /** Matches `UpstreamProject.name`. */
  project: string
  repo: string
  title: string
  number: number
  url: string
  status: ContributionStatus
  /** Merge date when merged, opening date when open. */
  date: string
  /** Diff size, for readers who want to know whether this was a typo fix. */
  diff: { additions: number; deletions: number; files: number }
  /** problem -> change -> effect, in two sentences at most. */
  writeUp?: { summary: string; tags: string[] }
}

/** Ordered by merged work first, then by the depth of the open work. */
export const upstreamProjects: UpstreamProject[] = [
  {
    slug: "grafana-pathfinder",
    name: "Grafana Pathfinder",
    about: "Grafana's interactive learning plugin, which brings docs and tutorials into Grafana. My work is in its authoring CLI, block editor and translations.",
    repos: ["grafana/grafana-pathfinder-app"],
  },
  {
    slug: "pictopy",
    name: "PictoPy",
    about: "AOSSIE's desktop photo gallery, which tags faces and objects on the device. Tauri, React and a Python backend.",
    repos: ["AOSSIE-Org/PictoPy"],
  },
  {
    slug: "blowhorn",
    name: "Blowhorn",
    about: "An AI social media manager. Its website, its tells bot-detection check and its Homebrew tap.",
    repos: ["blowhorn-ai/blowhorn-site", "blowhorn-ai/tells", "blowhorn-ai/homebrew-tap"],
    membership: "Member of the blowhorn-ai org since Nov 2026",
  },
  {
    slug: "holidays",
    name: "holidays",
    about: "A Python library of public and financial market holidays for countries around the world.",
    repos: ["vacanza/holidays"],
  },
  {
    slug: "loom",
    name: "Loom",
    about: "ClickHouse's shared memory, document search and code index for AI agents.",
    repos: ["ClickHouse/loom"],
  },
  {
    slug: "mdn",
    name: "MDN browser-compat-data",
    about: "The browser compatibility data behind the support tables on MDN.",
    repos: ["mdn/browser-compat-data"],
  },
  {
    slug: "layer5",
    name: "Layer5",
    about: "The Layer5 community website, in the middle of a move from Gatsby to Hugo.",
    repos: ["layer5io/layer5"],
  },
  {
    slug: "ansible",
    name: "Ansible",
    about: "The automation tool. Its community.general and amazon.aws collections and its documentation.",
    repos: ["ansible-collections/community.general", "ansible-collections/amazon.aws", "ansible/ansible-documentation"],
  },
  {
    slug: "uutils",
    name: "uutils",
    about: "Rust rewrites of the GNU command-line tools. Their awk and grep.",
    repos: ["uutils/awk", "uutils/grep"],
  },
  {
    slug: "optiland",
    name: "Optiland",
    about: "Optical design, optimization and analysis in Python, with differentiable ray tracing in PyTorch.",
    repos: ["optiland/optiland"],
  },
  {
    slug: "openwisp",
    name: "OpenWISP",
    about: "Open-source network management for routers and Wi-Fi: an Ansible role and the Python libraries behind it.",
    repos: ["openwisp/ansible-openwisp2", "openwisp/netjsonconfig", "openwisp/netdiff", "openwisp/openwisp-utils", "openwisp/openwisp-users"],
  },
  {
    slug: "ente",
    name: "Ente",
    about: "An end-to-end encrypted cloud, best known for photos. Its desktop app and Rust code.",
    repos: ["ente/ente"],
  },
  {
    slug: "listmonk",
    name: "listmonk",
    about: "A self-hosted newsletter and mailing list manager.",
    repos: ["knadh/listmonk"],
  },
  {
    slug: "headlamp",
    name: "Headlamp",
    about: "A Kubernetes web UI, maintained under Kubernetes SIGs.",
    repos: ["kubernetes-sigs/headlamp"],
  },
  {
    slug: "cvxpy",
    name: "CVXPY",
    about: "A Python modeling language for convex optimization.",
    repos: ["cvxpy/cvxpy"],
  },
  {
    slug: "astropy",
    name: "Astropy",
    about: "The core Python library for astronomy and astrophysics.",
    repos: ["astropy/astropy"],
  },
  {
    slug: "xarray",
    name: "xarray",
    about: "Labelled N-dimensional arrays and datasets in Python.",
    repos: ["pydata/xarray"],
  },
  {
    slug: "pybamm",
    name: "PyBaMM",
    about: "Physics-based battery models in Python.",
    repos: ["pybamm-team/PyBaMM"],
  },
  {
    slug: "shopstr",
    name: "Shopstr",
    about: "A permissionless Nostr marketplace for Bitcoin commerce.",
    repos: ["shopstr-eng/shopstr"],
  },
  {
    slug: "ubuntu",
    name: "Ubuntu",
    about: "Ubuntu's project documentation, plus craft-application and lscompute from Canonical.",
    repos: ["ubuntu/ubuntu-project-docs", "canonical/craft-application", "canonical/lscompute"],
  },
  {
    slug: "joplin",
    name: "Joplin",
    about: "The templates plugin for Joplin, the open-source note-taking app.",
    repos: ["joplin/plugin-templates"],
  },
  {
    slug: "plane",
    name: "Plane",
    about: "An open-source project management tool, used as an alternative to Jira and Linear.",
    repos: ["makeplane/plane"],
  },
  {
    slug: "signoz",
    name: "SigNoz",
    about: "An open-source observability platform built on OpenTelemetry.",
    repos: ["SigNoz/signoz"],
  },
  {
    slug: "arrow",
    name: "Apache Arrow",
    about: "The Rust implementation of Apache Arrow and Parquet.",
    repos: ["apache/arrow-rs"],
  },
  {
    slug: "qutip",
    name: "QuTiP",
    about: "The Quantum Toolbox in Python, and its two optimal control packages.",
    repos: ["qutip/qutip", "qutip/qutip-qoc", "qutip/qutip-qtrl"],
  },
  {
    slug: "rocket-chat",
    name: "Rocket.Chat",
    about: "An open-source team chat platform.",
    repos: ["RocketChat/Rocket.Chat"],
  },
  {
    slug: "cve-bin-tool",
    name: "CVE Binary Tool",
    about: "OpenSSF's scanner for known vulnerabilities in binaries and SBOMs.",
    repos: ["ossf/cve-bin-tool"],
  },
  {
    slug: "googletest",
    name: "GoogleTest",
    about: "Google's C++ testing framework.",
    repos: ["google/googletest"],
  },
  {
    slug: "cesium",
    name: "Cesium",
    about: "A JavaScript library for 3D globes and maps.",
    repos: ["CesiumGS/cesium"],
  },
  {
    slug: "kyverno",
    name: "Kyverno",
    about: "A policy-as-code engine for Kubernetes.",
    repos: ["kyverno/kyverno"],
  },
  {
    slug: "pylint",
    name: "Pylint",
    about: "The Python linter.",
    repos: ["pylint-dev/pylint"],
  },
  {
    slug: "python-devguide",
    name: "Python devguide",
    about: "The guide for people who work on CPython.",
    repos: ["python/devguide"],
  },
  {
    slug: "jaeger",
    name: "Jaeger",
    about: "The web UI for Jaeger, the CNCF distributed tracing platform.",
    repos: ["jaegertracing/jaeger-ui"],
  },
  {
    slug: "lnbits",
    name: "LNbits",
    about: "A Lightning wallet and accounts system.",
    repos: ["lnbits/lnbits"],
  },
  {
    slug: "kiwix",
    name: "Kiwix",
    about: "An offline reader for Wikipedia and other ZIM archives, written in JavaScript.",
    repos: ["kiwix/kiwix-js"],
  },
  {
    slug: "zulip",
    name: "Zulip",
    about: "The Flutter mobile app for Zulip, the open-source team chat.",
    repos: ["zulip/zulip-flutter"],
  },
  {
    slug: "stingray",
    name: "Stingray",
    about: "Spectral timing analysis for X-ray astronomy, in Python.",
    repos: ["StingraySoftware/stingray"],
  },
  {
    slug: "ecs-exporter",
    name: "Prometheus ECS exporter",
    about: "A Prometheus exporter for Amazon ECS.",
    repos: ["prometheus-community/ecs_exporter"],
  },
  {
    slug: "jam",
    name: "Jam",
    about: "The docs for Jam, a web interface for JoinMarket's Bitcoin coinjoins.",
    repos: ["joinmarket-webui/jamdocs"],
  },
  {
    slug: "mostro",
    name: "Mostro",
    about: "A peer-to-peer Bitcoin exchange over Nostr. The core types it shares with its clients.",
    repos: ["MostroP2P/mostro-core"],
  },
]

function pr(
  project: string,
  repo: string,
  number: number,
  status: ContributionStatus,
  date: string,
  title: string,
  diff: [additions: number, deletions: number, files: number],
  writeUp?: Contribution["writeUp"],
): Contribution {
  return {
    id: `${repo.split("/")[1].toLowerCase()}-${number}`,
    project,
    repo,
    title,
    number,
    url: `https://github.com/${repo}/pull/${number}`,
    status,
    date,
    diff: { additions: diff[0], deletions: diff[1], files: diff[2] },
    writeUp,
  }
}

/**
 * Since 2026. Within a project, written-up pull requests come first, merged
 * before open and ordered by how much diagnosis the change needed rather than
 * by line count. One-line entries follow, merged first, then newest first.
 */
export const contributions: Contribution[] = [
  // Grafana Pathfinder
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2510, "merged", "2026-11-25", "A stamp-ids command that gives translatable blocks and steps an id", [589, 5, 10], {
    summary:
      "Translations attach to block ids, and most pilot guides had none, so authors faced writing dozens by hand. Added a command that gives every translatable block and step a stable id without touching existing ones, validates the guide before it writes, and has a --check mode for CI.",
    tags: ["TypeScript", "CLI", "i18n"],
  }),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2486, "merged", "2026-11-25", "A rename-block command that rewrites the references to a block", [646, 8, 11], {
    summary:
      "Renaming a block by hand broke the section-completed conditions that point at it. The command rewrites every reference inside the package, writes nothing unless the whole package validates, and refuses with the file and key path when a translation would need moving by hand.",
    tags: ["TypeScript", "CLI", "Validation"],
  }),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2550, "merged", "2026-11-25", "Bring the zh-Hant translation keys back in line with en-US", [95, 13, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2551, "merged", "2026-11-25", "Bring the zh-TW translation keys back in line with en-US", [95, 13, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2519, "merged", "2026-11-25", "Warn about translation keys that match no block or step", [153, 7, 3]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2490, "merged", "2026-11-24", "Cover target reporting for local cloud runs in the end-to-end tests", [90, 0, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2489, "merged", "2026-11-24", "Use a Grafana UI button for the recording's Auto-group", [76, 35, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2484, "merged", "2026-11-23", "Use Grafana UI buttons for the recording's Stop and Return to start", [159, 47, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2485, "merged", "2026-11-23", "Use Grafana UI buttons for the guide's Back controls", [61, 18, 2]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2470, "merged", "2026-11-19", "Author collapsible containers with add-block", [190, 25, 9]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2469, "merged", "2026-11-19", "Turn on noUncheckedIndexedAccess for the CLI build", [1, 0, 1]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2556, "open", "2026-11-26", "Report and prune orphaned translation entries when a block is removed", [326, 5, 5]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2554, "open", "2026-11-25", "Require unique ids on translatable blocks and steps", [257, 8, 3]),
  pr("Grafana Pathfinder", "grafana/grafana-pathfinder-app", 2549, "open", "2026-11-25", "Bring the zh-Hans translation keys back in line with en-US", [95, 13, 2]),

  // PictoPy
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1392, "merged", "2026-07-29", "Remove stale face clusters after folder deletion", [392, 2, 5], {
    summary:
      "Deleted folders left their face clusters visible in the gallery, and clustering never started on a first tagging pass. Four independent causes behind one report: a bootstrap gap in the incremental clustering branch, a missing HAVING filter that kept empty clusters queryable, a return-shape bug that made recluster raise before it could clear them, and a React Query cache tag that never invalidated.",
    tags: ["Python", "SQL", "React Query", "Debugging"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1374, "merged", "2026-07-19", "Accessibility and controls-visibility for the video player", [290, 36, 3], {
    summary:
      "The player's progress bar was invisible to assistive technology and its controls hid themselves while paused. Exposed the seek bar as a real slider with keyboard seeking, gave every control a state-aware label, and made hidden controls non-interactive rather than merely transparent.",
    tags: ["TypeScript", "React", "Accessibility", "Testing"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1442, "merged", "2026-08-02", "Run lint checks without releasing the gated CI jobs", [62, 37, 3], {
    summary:
      "Fork pull requests need maintainer approval, and that approval is all-or-nothing, so a 44-second lint job could never run without also releasing the expensive build jobs. Moved lint to its own pull_request_target workflow, hardened with empty permissions, no secrets, an explicit head checkout without credentials, and an install that runs no scripts.",
    tags: ["CI", "GitHub Actions", "Supply-chain safety"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1295, "merged", "2026-06-08", "Fix zoom behaviour that only broke in production builds", [2309, 499, 12], {
    summary:
      "Scroll-to-zoom fell back to the library default in production because the custom wheel listener depended on an internal wrapper that was not always mounted on the first effect run. Attached the listener to a container the component owns instead, so zoom anchors to the cursor only on axes that actually overflow.",
    tags: ["TypeScript", "React", "Production debugging"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1289, "merged", "2026-05-28", "Auto-close inactive merge-conflicted pull requests", [58, 0, 1], {
    summary:
      "Maintainers were manually chasing pull requests that had gone stale behind merge conflicts. Added a workflow that closes them once they have been conflicted and untouched long enough to be abandoned.",
    tags: ["CI", "Maintainer tooling"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1349, "open", "2026-06-28", "Run global reclustering as a background job", [888, 88, 14], {
    summary:
      "The frontend aborted every request after ten seconds, so reclustering a large library failed in the UI while the backend kept running to completion. Moved reclustering to a polled background job that refuses to start a second pass while one is running, and gave the slow search endpoints their own timeout.",
    tags: ["Python", "React", "Background jobs"],
  }),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1266, "merged", "2026-05-14", "Fix Markdown lint errors and add the check to CI", [183, 125, 19]),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1667, "open", "2026-10-27", "Keep a backend test from writing into the real thumbnails folder", [9, 1, 1]),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1498, "open", "2026-08-19", "Retire TEST_MODE and build on the test database guard", [37, 29, 8]),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1480, "open", "2026-08-09", "Strip filler comments and dead commented-out code across 171 files", [301, 1552, 170]),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1354, "open", "2026-06-30", "Rename a misleadingly named build feature and fail loudly when a release lacks it", [180, 134, 6]),
  pr("PictoPy", "AOSSIE-Org/PictoPy", 1353, "open", "2026-06-30", "Remove a SQLite pragma that affected no queries", [75, 1, 2]),

  // Blowhorn
  pr("Blowhorn", "blowhorn-ai/blowhorn-site", 783, "merged", "2026-11-26", "Say platform instead of network for the places Blowhorn posts", [180, 140, 51]),
  pr("Blowhorn", "blowhorn-ai/blowhorn-site", 782, "merged", "2026-11-26", "Add a bookmarklet tip for the desktop app", [60, 0, 5]),
  pr("Blowhorn", "blowhorn-ai/blowhorn-site", 697, "merged", "2026-11-21", "Add the Blowhorn logo above the footer tagline", [16, 8, 2]),
  pr("Blowhorn", "blowhorn-ai/blowhorn-site", 600, "merged", "2026-11-18", "Swap the Windows notify button for an email field", [221, 22, 6]),
  pr("Blowhorn", "blowhorn-ai/tells", 46, "merged", "2026-11-14", "Fingerprint stability checks and randomization detection", [1882, 19, 18]),
  pr("Blowhorn", "blowhorn-ai/tells", 45, "merged", "2026-11-13", "Capture tooling and a CI gate for the known-good corpus", [593, 0, 7]),
  pr("Blowhorn", "blowhorn-ai/blowhorn-site", 780, "open", "2026-11-25", "Add a how-to video to the bookmarklet card", [95, 2, 7]),
  pr("Blowhorn", "blowhorn-ai/homebrew-tap", 6, "open", "2026-11-23", "Add the Slack Notify workflow from tells", [41, 0, 1]),

  // holidays
  pr("holidays", "vacanza/holidays", 4247, "merged", "2026-11-26", "Add the 2026 trading schedule reference for ICE Futures Europe", [20, 4, 2]),
  pr("holidays", "vacanza/holidays", 4248, "merged", "2026-11-25", "Add Malawi's 2025 General Election Day", [39, 2, 3]),
  pr("holidays", "vacanza/holidays", 4224, "merged", "2026-11-24", "Add observed holidays and 2025 special holidays for Samoa", [151, 656, 4]),
  pr("holidays", "vacanza/holidays", 4225, "merged", "2026-11-24", "Restore Easter Saturday in Papua New Guinea and add its 2025 special holidays", [81, 8, 3]),
  pr("holidays", "vacanza/holidays", 4223, "merged", "2026-11-24", "Add Palau's National Day of Democracy from 2012", [48, 5, 3]),
  pr("holidays", "vacanza/holidays", 4246, "open", "2026-11-24", "Add exact dates for Cameroon's holidays from 2024 to 2026", [52, 9, 3]),

  // Loom
  pr("Loom", "ClickHouse/loom", 758, "merged", "2026-11-19", "Read GraphQL schema files in the code index", [845, 14, 17], {
    summary:
      "GraphQL schema files were indexed as plain text, so symbol, caller and outline queries found nothing in them. Added a parser lane that turns types and root operation fields into symbols, and field types and implements lists into edges.",
    tags: ["Python", "GraphQL", "Code indexing"],
  }),
  pr("Loom", "ClickHouse/loom", 929, "merged", "2026-11-19", "A minimal Go client for the memory operations", [961, 1, 9], {
    summary:
      "Go code that wanted agent memory had to hand-roll an HTTP call for each operation. Added a client on the standard library alone for set, get, search and delete, with typed results and an error type that carries the server's code, category and retry hint.",
    tags: ["Go", "SDK", "HTTP"],
  }),
  pr("Loom", "ClickHouse/loom", 742, "merged", "2026-11-16", "Define code links and their states in the glossary", [5, 0, 1]),
  pr("Loom", "ClickHouse/loom", 741, "merged", "2026-11-16", "Name session briefs in the multi-agent use case", [3, 0, 1]),
  pr("Loom", "ClickHouse/loom", 674, "merged", "2026-11-16", "Unit test for budgets_exceeded with zero budgets, bounds and order", [51, 0, 1]),

  // MDN browser-compat-data
  pr("MDN browser-compat-data", "mdn/browser-compat-data", 31234, "merged", "2026-11-24", "Add a macOS 26 note to dynamic-range-limit in Safari", [12, 3, 1]),
  pr("MDN browser-compat-data", "mdn/browser-compat-data", 31235, "merged", "2026-11-24", "Add MouseEvent.webkitForce", [31, 0, 1]),
  pr("MDN browser-compat-data", "mdn/browser-compat-data", 31184, "merged", "2026-11-20", "Add Content-Encoding: gzip", [37, 0, 1]),
  pr("MDN browser-compat-data", "mdn/browser-compat-data", 31220, "open", "2026-11-21", "Add srcdoc, data: and blob: subfeatures to iframe loading", [97, 0, 1]),

  // Layer5
  pr("Layer5", "layer5io/layer5", 8337, "merged", "2026-11-25", "URL inventory and per-collection checks for the Hugo migration", [389, 25, 8], {
    summary:
      "Moving the Layer5 site from Gatsby to Hugo needed a way to tell which live URLs the new site still serves. Built an inventory of all 1,483 URLs from the sitemap, the redirects and the deployed build, and a CI check that reports what is missing per collection, so each collection can become a hard gate once it is migrated.",
    tags: ["JavaScript", "CI", "Hugo", "Site migration"],
  }),
  pr("Layer5", "layer5io/layer5", 8497, "merged", "2026-11-25", "Count Grid2 and CommonForm only when they convert", [29, 3, 2]),
  pr("Layer5", "layer5io/layer5", 8472, "merged", "2026-11-24", "Grid2, CommonForm and ContentForm shortcodes and converter rules", [329, 14, 12]),

  // Ansible
  pr("Ansible", "ansible-collections/community.general", 13348, "merged", "2026-11-25", "Document the incus inventory plugin's file name requirement", [1, 0, 1]),
  pr("Ansible", "ansible-collections/community.general", 13333, "merged", "2026-11-25", "Clean up the nmcli examples", [227, 419, 1]),
  pr("Ansible", "ansible-collections/community.general", 13311, "merged", "2026-11-20", "Add src to the nmcli module's extended IPv4 and IPv6 routes", [140, 0, 3]),
  pr("Ansible", "ansible-collections/amazon.aws", 3249, "open", "2026-11-18", "Write the boto3 and tags doc fragments as plain strings", [109, 17, 5]),
  pr("Ansible", "ansible/ansible-documentation", 4207, "open", "2026-11-18", "Document Keycloak service account auth for ansible-galaxy", [16, 3, 1]),

  // uutils
  pr("uutils", "uutils/awk", 197, "merged", "2026-11-25", "Report an invalid regex as an error instead of panicking", [41, 6, 3], {
    summary:
      "A regex that did not compile, like /(/, crashed awk with a Rust panic. Matching now returns the error, so awk prints a diagnostic and exits with status 2, with tests that fail before the change.",
    tags: ["Rust", "Error handling"],
  }),
  pr("uutils", "uutils/awk", 199, "merged", "2026-11-25", "Make next and nextfile fatal in a function called from a special rule like BEGIN", [74, 4, 2]),
  pr("uutils", "uutils/awk", 187, "merged", "2026-11-19", "Make an input file that can't be opened fatal", [64, 17, 5]),
  pr("uutils", "uutils/grep", 221, "open", "2026-11-18", "Print GNU's message for an unknown option", [75, 2, 2]),
  pr("uutils", "uutils/awk", 188, "open", "2026-11-18", "Report an unreadable -f file and run --source programs", [339, 55, 8]),

  // Optiland
  pr("Optiland", "optiland/optiland", 1241, "merged", "2026-11-25", "A LayoutRecorder that animates an optimization run", [517, 5, 7], {
    summary:
      "There was no way to watch a lens design change while the optimizer worked on it. Added an observer that keeps a cheap copy of the design every few steps, then draws the lens beside the merit history as a GIF or MP4 once the run ends.",
    tags: ["Python", "NumPy", "Matplotlib"],
  }),
  pr("Optiland", "optiland/optiland", 1211, "merged", "2026-11-23", "A page mapping OpticStudio and CODE V terms to Optiland", [414, 1, 4]),

  // OpenWISP
  pr("OpenWISP", "openwisp/ansible-openwisp2", 632, "open", "2026-07-01", "Keep the Django log owned by the web server user", [99, 0, 3], {
    summary:
      "The cron jobs ran from root's crontab, so when the Django log rotated the new file belonged to root, and every process running as www-data then failed at startup. Moved the jobs to the application user, created the log ahead of time with the right owner, and added regression tests for both.",
    tags: ["Ansible", "Linux permissions", "Provisioning"],
  }),
  pr("OpenWISP", "openwisp/openwisp-utils", 826, "merged", "2026-11-18", "Add Python 3.14 and 3.15 support to openwisp-utils", [33, 2, 3]),
  pr("OpenWISP", "openwisp/netjsonconfig", 434, "merged", "2026-11-13", "Test netjsonconfig on Python 3.14 and 3.15 in CI", [5, 1, 2]),
  pr("OpenWISP", "openwisp/openwisp-users", 620, "open", "2026-11-23", "Add Python 3.14 and 3.15 support to openwisp-users", [9, 1, 2]),
  pr("OpenWISP", "openwisp/netdiff", 187, "open", "2026-11-10", "Test netdiff on Python 3.14 and 3.15 in CI", [5, 1, 2]),

  // Ente
  pr("Ente", "ente/ente", 14715, "merged", "2026-11-25", "Stop the desktop app's log loop when stdout is a closed pipe", [4, 0, 2], {
    summary:
      "When the program that launched the desktop app exited, every console write raised an error that the logger caught and wrote to the console again, so the app spun and grew its log without end. Ignoring failed writes to the closed pipes took a 10-second run from 7.3 s of CPU and a 33 MB log to 0.25 s and 441 bytes.",
    tags: ["Electron", "Node.js", "Debugging"],
  }),
  pr("Ente", "ente/ente", 14716, "open", "2026-11-18", "List .meta files before removing legacy sidecars in the Rust adopt step", [8, 1, 2]),

  // listmonk
  pr("listmonk", "knadh/listmonk", 3368, "merged", "2026-11-22", "Plural forms for subscriber count messages", [10, 10, 3]),

  // Headlamp
  pr("Headlamp", "kubernetes-sigs/headlamp", 8493, "merged", "2026-11-18", "Fix Helm release lookup errors and a VerifyUser timeout", [160, 20, 2], {
    summary:
      "The backend ignored release lookup errors other than not found, so an RBAC denial still let uninstall, rollback and upgrade answer 202 and run. Those handlers now answer 403 or 500, and the user check that had no deadline times out after 10 seconds, with tests against a fake API server.",
    tags: ["Go", "Kubernetes", "Helm"],
  }),

  // CVXPY
  pr("CVXPY", "cvxpy/cvxpy", 3670, "merged", "2026-11-25", "Add the quantum entropy atoms to the atoms table and API docs", [32, 2, 4]),
  pr("CVXPY", "cvxpy/cvxpy", 3671, "open", "2026-11-25", "A guide to adding a new atom", [237, 0, 1]),

  // Astropy
  pr("Astropy", "astropy/astropy", 20906, "merged", "2026-11-19", "Fix fit_deriv in the custom_model docstring example", [8, 1, 1]),

  // xarray
  pr("xarray", "pydata/xarray", 11917, "merged", "2026-11-25", "Allow NETCDF3_64BIT_DATA in to_netcdf without an engine", [57, 7, 7], {
    summary:
      "Writing a CDF5 file without naming an engine raised a ValueError, because the default engine picker only knew four formats. It now accepts the fifth and picks netCDF4, the one backend that can write it.",
    tags: ["Python", "netCDF"],
  }),
  pr("xarray", "pydata/xarray", 11944, "open", "2026-11-26", "Return False from module_available when a parent package is missing", [18, 1, 3]),
  pr("xarray", "pydata/xarray", 11916, "open", "2026-11-18", "Allow interp along dimensions with a single coordinate value", [177, 0, 5]),
  pr("xarray", "pydata/xarray", 11915, "open", "2026-11-18", "Document that explicit to_zarr region slices are positional", [33, 0, 4]),

  // PyBaMM
  pr("PyBaMM", "pybamm-team/PyBaMM", 6120, "merged", "2026-11-25", "Fix the dead Simulation API link and skip placeholder URLs in the link check", [10, 2, 2]),

  // Shopstr
  pr("Shopstr", "shopstr-eng/shopstr", 688, "merged", "2026-11-25", "Stop targeting kind 30402 when deleting zapsnag notes", [104, 4, 2]),
  pr("Shopstr", "shopstr-eng/shopstr", 702, "open", "2026-11-25", "Send no k tag when deleting an unknown product", [40, 5, 2]),

  // Ubuntu
  pr("Ubuntu", "ubuntu/ubuntu-project-docs", 908, "merged", "2026-11-24", "Add questing to the end-of-life bug response", [1, 1, 1]),
  pr("Ubuntu", "canonical/craft-application", 1272, "open", "2026-11-25", "Move long validation inputs to the error details", [107, 3, 5]),
  pr("Ubuntu", "ubuntu/ubuntu-project-docs", 909, "open", "2026-11-23", "Fix the dead Debian wiki link on the governance page", [1, 1, 1]),
  pr("Ubuntu", "ubuntu/ubuntu-project-docs", 905, "open", "2026-11-22", "Review and clean up the Apport developer how-to", [115, 169, 1]),
  pr("Ubuntu", "canonical/craft-application", 1265, "open", "2026-11-20", "Show byte units in download progress bars", [12, 5, 6]),
  pr("Ubuntu", "canonical/lscompute", 46, "open", "2026-11-19", "Set the snap version from the latest tag", [10, 1, 2]),

  // Joplin
  pr("Joplin", "joplin/plugin-templates", 181, "open", "2026-10-12", "Fix a regex that lost its whitespace class in a template literal", [30, 2, 2], {
    summary:
      "The pattern that finds special variables was built in a template literal, where \\S collapses to a plain S, so a variable named my_template_title was mistaken for template_title and using the template threw an error. Escaped it, removed the lint suppression that had been hiding the warning, and added a regression test.",
    tags: ["TypeScript", "Regex", "Testing"],
  }),
  pr("Joplin", "joplin/plugin-templates", 185, "open", "2026-10-12", "Keep dollar signs in variable values instead of reading them as replace patterns", [20, 1, 2]),
  pr("Joplin", "joplin/plugin-templates", 183, "open", "2026-10-12", "Fix the to-do alarm examples that failed outside one date format", [3, 3, 1]),
  pr("Joplin", "joplin/plugin-templates", 182, "open", "2026-10-12", "Quote variable values that contain double quotes, so the YAML parses", [49, 4, 2]),

  // Plane
  pr("Plane", "makeplane/plane", 10232, "open", "2026-11-09", "Keyboard selection in selects without a search field", [128, 3, 5], {
    summary:
      "Twenty-seven selects, including work item priority, member role and module status, opened with Enter and then ignored every navigation key, because base-ui drives list navigation from a search input these selects do not have. The select now moves focus to the list when there is no search field, with tests that fail before the change.",
    tags: ["TypeScript", "React", "Accessibility", "Testing"],
  }),
  pr("Plane", "makeplane/plane", 10223, "open", "2026-11-08", "Keep the mobile calendar's selected day on screen", [24, 6, 1], {
    summary:
      "On mobile, moving to another month or week kept the old selected day, so the list under the calendar went empty and quick add created work items on the wrong date. The selected day is now derived from the range on screen, including weeks with hidden weekends, and was checked step by step across every navigation control.",
    tags: ["TypeScript", "React", "Mobile"],
  }),
  pr("Plane", "makeplane/plane", 10190, "open", "2026-11-03", "Show the mobile calendar's day list once instead of twice", [2, 28, 1]),

  // SigNoz
  pr("SigNoz", "SigNoz/signoz", 13750, "open", "2026-11-25", "Keep series with swapped group-by values apart", [115, 6, 2]),
  pr("SigNoz", "SigNoz/signoz", 13589, "open", "2026-11-13", "Match CONTAINS values literally in the query builder", [55, 6, 6]),
  pr("SigNoz", "SigNoz/signoz", 13575, "open", "2026-11-13", "Drop the relative-window wording from alert history labels on custom ranges", [105, 10, 5]),

  // Apache Arrow
  pr("Apache Arrow", "apache/arrow-rs", 12459, "open", "2026-11-25", "Return zeros when the required scale is far below the product scale", [63, 2, 1]),
  pr("Apache Arrow", "apache/arrow-rs", 12458, "open", "2026-11-25", "An example of pipelined async row group reads in parquet", [81, 0, 2]),
  pr("Apache Arrow", "apache/arrow-rs", 12457, "open", "2026-11-25", "Ignore the zizmor findings that are safe usages", [4, 4, 4]),

  // QuTiP
  pr("QuTiP", "qutip/qutip-qtrl", 70, "open", "2026-11-25", "Replace bare except clauses in loadparams", [90, 10, 2]),
  pr("QuTiP", "qutip/qutip", 3113, "open", "2026-11-25", "Remove redundant equality constraints from the dnorm SDP", [27, 2, 3]),
  pr("QuTiP", "qutip/qutip-qoc", 91, "open", "2026-11-25", "Fix the continuous control example in the control guide", [13, 4, 1]),

  // Rocket.Chat
  pr("Rocket.Chat", "RocketChat/Rocket.Chat", 41121, "open", "2026-06-30", "Fix DeepL attachment translation returning 403", [9, 1, 2], {
    summary:
      "Attachment translation authenticated with DeepL's deprecated auth_key query parameter, which the API had stopped accepting. Switched it to the header-and-POST method the rest of the integration already used.",
    tags: ["TypeScript", "API integration"],
  }),
  pr("Rocket.Chat", "RocketChat/Rocket.Chat", 41186, "open", "2026-07-05", "Return the permissions table to page one when the filter changes", [47, 26, 4]),

  // CVE Binary Tool
  pr("CVE Binary Tool", "ossf/cve-bin-tool", 6153, "open", "2026-11-23", "Re-enable the SBOM tests skipped since #4247", [64, 14, 1]),
  pr("CVE Binary Tool", "ossf/cve-bin-tool", 6152, "open", "2026-11-23", "Upgrade old database tables before creating indexes", [42, 5, 2]),

  // GoogleTest
  pr("GoogleTest", "google/googletest", 4989, "open", "2026-06-01", "Flags to suppress individual startup notes", [246, 9, 11], {
    summary:
      "GoogleTest prints filter, shard, and shuffle notes at startup with no way to silence them individually, which makes long filter strings drown the output. Added three independent boolean flags, each defaulting to the current behaviour.",
    tags: ["C++", "Testing"],
  }),

  // Cesium
  pr("Cesium", "CesiumGS/cesium", 14062, "open", "2026-11-18", "Copy xOffset and yOffset in PerspectiveFrustum.clone", [35, 0, 4]),

  // Kyverno
  pr("Kyverno", "kyverno/kyverno", 18814, "open", "2026-11-23", "Drop the Legacy Policies bullet from the Grafana dashboard text", [1, 1, 1]),

  // Pylint
  pr("Pylint", "pylint-dev/pylint", 11848, "open", "2026-11-18", "Document how to give a reporter plugin its own options", [79, 1, 3]),

  // Python devguide
  pr("Python devguide", "python/devguide", 1988, "open", "2026-11-25", "Rewrite the generated code check in the Argument Clinic tutorial", [61, 28, 1]),

  // Jaeger
  pr("Jaeger", "jaegertracing/jaeger-ui", 4718, "open", "2026-11-03", "Correct screen reader roles for expand toggles", [109, 65, 16], {
    summary:
      "Expand and collapse controls in the trace view used role=\"switch\", so screen readers announced them as on/off switches. Moved them to buttons with aria-expanded, and compared Chrome's accessibility tree before and after.",
    tags: ["TypeScript", "React", "Accessibility"],
  }),

  // LNbits
  pr("LNbits", "lnbits/lnbits", 4375, "open", "2026-11-25", "Keep admin settings edits after the 2FA check", [25, 3, 2]),

  // Kiwix
  pr("Kiwix", "kiwix/kiwix-js", 1573, "open", "2026-11-23", "Set the window title to the article title", [75, 0, 4]),

  // Zulip
  pr("Zulip", "zulip/zulip-flutter", 2486, "open", "2026-10-12", "Replace fixed waits in the topic list tests with the real transition length", [9, 6, 1]),

  // Stingray
  pr("Stingray", "StingraySoftware/stingray", 1028, "open", "2026-11-18", "Make the Simulator's impulse responses independent of dt", [238, 106, 7]),

  // Prometheus ECS exporter
  pr("Prometheus ECS exporter", "prometheus-community/ecs_exporter", 200, "open", "2026-11-18", "Add user-facing documentation", [316, 2, 5]),

  // Jam
  pr("Jam", "joinmarket-webui/jamdocs", 81, "open", "2026-11-23", "Add coinbase to the glossary", [21, 1, 1]),

  // Mostro
  pr("Mostro", "MostroP2P/mostro-core", 191, "open", "2026-11-25", "Publish and release only on exact version tag pushes", [24, 6, 1]),
]

/**
 * Where it started: Hacktoberfest 2021 and 2022. Docs, policy and contributing
 * files, all merged. Kept apart from the counts above because none of it is
 * code, and the counts should not borrow from it.
 */
export const earlierContributions: Contribution[] = [
  pr("Android FHIR SDK", "ohs-foundation/android-fhir", 1662, "merged", "2022-11-02", "Move the contributing guide to the repository root and fix its links", [4, 3, 3]),
  pr("Scrapy w3lib", "scrapy/w3lib", 194, "merged", "2022-11-25", "Add a code of conduct", [132, 0, 1]),
  pr("QuestDB", "questdb/questdb", 2629, "merged", "2022-10-25", "Add a security policy", [9, 0, 2]),
  pr("Tailwind CSS", "tailwindlabs/tailwindcss", 7723, "merged", "2022-03-02", "Fix a typo in the contributing guide", [1, 1, 1]),
  pr("Appsmith", "appsmithorg/appsmith", 8921, "merged", "2021-11-12", "Clarify the security policy and the community events page", [5, 5, 2]),
  pr("Symbl.ai", "symblai/Symbl-powered-Agora-RTE-app", 45, "merged", "2021-11-01", "Add a security policy to the Agora video app", [10, 0, 1]),
]

export const mergedContributions = contributions.filter((c) => c.status === "merged")
export const openContributions = contributions.filter((c) => c.status === "open")

/** Most recently merged first. */
export const latestMerged = [...mergedContributions].sort((a, b) => b.date.localeCompare(a.date))[0]

/** Three picks for the homepage: two merged write-ups and the strongest open one. */
export const contributionHighlights = ["pictopy-1392", "ente-14715", "plane-10232"].map((id) => {
  const found = contributions.find((c) => c.id === id)
  if (!found) throw new Error(`Unknown contribution highlight: ${id}`)
  return found
})

/** Contributions grouped under their project, in `upstreamProjects` order. */
export const contributionsByProject = upstreamProjects.map((project) => {
  const items = contributions.filter((c) => c.project === project.name)
  return {
    project,
    writeUps: items.filter((c) => c.writeUp),
    // Merged before open, then newest first.
    others: items
      .filter((c) => !c.writeUp)
      .sort((a, b) => (a.status === b.status ? b.date.localeCompare(a.date) : a.status === "merged" ? -1 : 1)),
    merged: items.filter((c) => c.status === "merged").length,
    open: items.filter((c) => c.status === "open").length,
  }
})

{
  const known = new Set(upstreamProjects.map((p) => p.name))
  const stray = contributions.find((c) => !known.has(c.project))
  if (stray) throw new Error(`Contribution ${stray.id} names an unknown project: ${stray.project}`)
}

/** My own public repositories. Separate from contributing to other people's. */
export const personalOpenSource = [
  {
    name: "ChronoOS",
    repo: "VanshajPoonia/chronosapien",
    url: "https://github.com/VanshajPoonia/chronosapien",
    description: "A Rust no_std x86_64 hobby operating system, documented down to which claims are runtime-verified.",
    language: "Rust",
    caseStudy: "/work/chronosapien",
  },
  {
    name: "TensorTrail",
    repo: "VanshajPoonia/TensorTrail",
    url: "https://github.com/VanshajPoonia/TensorTrail",
    description: "A NumPy-backed neural network framework with a readable autograd engine and 137 tests.",
    language: "Python",
    caseStudy: "/work/tensortrail",
  },
  {
    name: "ASCII Camera",
    repo: "VanshajPoonia/asciicamera",
    url: "https://github.com/VanshajPoonia/asciicamera",
    description: "A real-time webcam-to-ASCII renderer, MIT licensed with contribution guidelines.",
    language: "TypeScript",
  },
]

export const contributionCounts = {
  merged: mergedContributions.length,
  open: openContributions.length,
  projects: upstreamProjects.length,
  earlier: earlierContributions.length,
}
