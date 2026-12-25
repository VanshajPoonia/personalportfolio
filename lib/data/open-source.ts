import source from "./open-source.json"

/**
 * Open-source contributions to codebases I did not write.
 *
 * The facts (state, date, diff size, commit) and the titles are in
 * `open-source.json`, one pull request per line. The projects and the
 * paragraphs are here.
 *
 * Every entry is a pull request I authored. Forks are not contributions and do
 * not appear. Statuses were checked on `contributionsLastVerified`; if one has
 * since changed, the label is the thing that is out of date, not the work.
 *
 * Pull requests that were closed without merging are left out. Everything
 * merged since 2026 is listed. The ones worth a paragraph have an entry in
 * `writeUps`; the rest show as one line with their diff size.
 */

export type ContributionStatus = "merged" | "open"

export interface UpstreamProject {
  /** Anchor on the open source page. */
  slug: string
  name: string
  /** What the project is, for a reader who has never heard of it. */
  about: string
  /** Every repository I have a pull request in, owner/name. */
  repos: string[]
  /** Set when the code is not on GitHub. */
  host?: string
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
  /** "#12" on GitHub, "!12" on GitLab. */
  ref: string
  url: string
  status: ContributionStatus
  /** Merge date when merged, opening date when open. */
  date: string
  /** Diff size, for readers who want to know whether this was a typo fix. */
  diff: { additions: number; deletions: number; files: number }
  /** problem -> change -> effect, in two sentences at most. */
  writeUp?: { summary: string; tags: string[] }
  /** Where the change landed. */
  commit?: { url: string; short: string; label: "commit" | "merge commit" }
}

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
    about: "An AI social media manager. Its website, its tells bot-detection check, its MCP server and its Homebrew tap.",
    repos: ["blowhorn-ai/blowhorn-site", "blowhorn-ai/tells", "blowhorn-ai/blowhorn-mcp", "blowhorn-ai/homebrew-tap"],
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
    about: "ClickHouse's shared memory, document search and code index for AI tools.",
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
    about: "The Layer5 community website, in the middle of a move from Gatsby to Hugo, and the docs site.",
    repos: ["layer5io/layer5", "layer5io/docs"],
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
    about: "Rust rewrites of the GNU command-line tools. Their awk, grep and findutils, and their date parser.",
    repos: ["uutils/awk", "uutils/grep", "uutils/findutils", "uutils/parse_datetime"],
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
    about: "Open-source network management for routers and Wi-Fi: an Ansible role, the controller and the Python libraries behind it.",
    repos: ["openwisp/ansible-openwisp2", "openwisp/netjsonconfig", "openwisp/netdiff", "openwisp/openwisp-utils", "openwisp/openwisp-users", "openwisp/openwisp-controller"],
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
    about: "Ubuntu's project documentation, plus craft-application, craft-store, charmcraft and lscompute from Canonical.",
    repos: ["ubuntu/ubuntu-project-docs", "canonical/craft-application", "canonical/craft-store", "canonical/charmcraft", "canonical/lscompute"],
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
    about: "The Rust implementation of Apache Arrow and Parquet, its object store crate and the Go implementation.",
    repos: ["apache/arrow-rs", "apache/arrow-rs-object-store", "apache/arrow-go"],
  },
  {
    slug: "qutip",
    name: "QuTiP",
    about: "The Quantum Toolbox in Python, its two optimal control packages and its JAX backend.",
    repos: ["qutip/qutip", "qutip/qutip-qoc", "qutip/qutip-qtrl", "qutip/qutip-jax"],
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
    about: "A policy-as-code engine for Kubernetes, and its website.",
    repos: ["kyverno/kyverno", "kyverno/website"],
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
    slug: "kiwix",
    name: "Kiwix",
    about: "An offline reader for Wikipedia and other ZIM archives, written in JavaScript, and openZIM's starter project for Python tools.",
    repos: ["kiwix/kiwix-js", "openzim/_python-bootstrap"],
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
    slug: "prometheus-exporters",
    name: "Prometheus exporters",
    about: "The Prometheus exporters for Amazon ECS and PostgreSQL.",
    repos: ["prometheus-community/ecs_exporter", "prometheus-community/postgres_exporter"],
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
    about: "A peer-to-peer Bitcoin exchange over Nostr. Its server and the core types it shares with its clients.",
    repos: ["MostroP2P/mostro-core", "MostroP2P/mostro"],
  },
  {
    slug: "gitlab",
    name: "GitLab",
    about: "The DevOps platform. Its Rails and Vue application, editor language server, design system site, AI assistant service and Go service library.",
    repos: ["gitlab-org/gitlab", "gitlab-org/editor-extensions/gitlab-lsp", "gitlab-org/gitlab-services/design.gitlab.com", "gitlab-org/modelops/applied-ml/code-suggestions/ai-assist", "gitlab-org/labkit"],
    host: "gitlab.com",
  },
  {
    slug: "opentelemetry",
    name: "OpenTelemetry",
    about: "The open standard for traces, metrics and logs. Its Go and JavaScript extensions and semantic conventions.",
    repos: ["open-telemetry/opentelemetry-go-contrib", "open-telemetry/opentelemetry-js-contrib", "open-telemetry/semantic-conventions"],
  },
  {
    slug: "oras",
    name: "ORAS",
    about: "A command line client that stores any kind of file in an OCI registry. Its CLI, its website and the Node.js bindings for its Rust client.",
    repos: ["oras-project/oras", "oras-project/oras-www", "oras-project/rust-oci-client-node"],
  },
  {
    slug: "kubescape",
    name: "Kubescape",
    about: "A Kubernetes security scanner. Its CLI, Helm charts, Git URL library, Headlamp plugin and GitHub action.",
    repos: ["kubescape/kubescape", "kubescape/helm-charts", "kubescape/go-git-url", "kubescape/headlamp-plugin", "kubescape/github-action"],
  },
  {
    slug: "nicegui",
    name: "NiceGUI",
    about: "A Python library for building web interfaces.",
    repos: ["zauberzeug/nicegui"],
  },
  {
    slug: "kestra",
    name: "Kestra",
    about: "A workflow orchestrator driven by YAML, and its command line tool.",
    repos: ["kestra-io/kestra", "kestra-io/kestractl"],
  },
  {
    slug: "lima",
    name: "Lima",
    about: "Linux virtual machines with a focus on running containers.",
    repos: ["lima-vm/lima"],
  },
  {
    slug: "meshery",
    name: "Meshery",
    about: "A manager for cloud native infrastructure. Its server, website and performance test action.",
    repos: ["meshery/meshery", "meshery/meshery.io", "layer5io/meshery-performance-action"],
  },
  {
    slug: "mitiq",
    name: "Mitiq",
    about: "A Python toolkit for error mitigation on quantum computers.",
    repos: ["unitaryfoundation/mitiq"],
  },
  {
    slug: "grafana",
    name: "Grafana",
    about: "The dashboard and observability platform, with its Mimir metrics store and Tempo tracing backend.",
    repos: ["grafana/grafana", "grafana/mimir", "grafana/tempo"],
  },
  {
    slug: "open-food-facts",
    name: "Open Food Facts",
    about: "An open database of food products. Its API docs, folksonomy API, Ruby client and web components.",
    repos: ["openfoodfacts/documentation", "openfoodfacts/folksonomy_api", "openfoodfacts/openfoodfacts-ruby", "openfoodfacts/openfoodfacts-webcomponents"],
  },
  {
    slug: "clickhouse-clients",
    name: "ClickHouse clients",
    about: "The Go, Python and C++ clients for the ClickHouse database, and its Flink connector.",
    repos: ["ClickHouse/clickhouse-go", "ClickHouse/clickhouse-connect", "ClickHouse/clickhouse-cpp", "ClickHouse/flink-connector-clickhouse"],
  },
  {
    slug: "sqlparser",
    name: "DataFusion SQL parser",
    about: "An extensible SQL lexer and parser for Rust.",
    repos: ["apache/datafusion-sqlparser-rs"],
  },
  {
    slug: "iceberg",
    name: "Apache Iceberg",
    about: "The Rust implementation of the Iceberg table format.",
    repos: ["apache/iceberg-rust"],
  },
  {
    slug: "airflow",
    name: "Apache Airflow",
    about: "A platform for writing, scheduling and monitoring workflows.",
    repos: ["apache/airflow"],
  },
  {
    slug: "open-library",
    name: "Open Library",
    about: "The Internet Archive's open catalogue of books.",
    repos: ["internetarchive/openlibrary"],
  },
  {
    slug: "agent-sandbox",
    name: "Agent Sandbox",
    about: "Isolated, stateful sandboxes for workloads on Kubernetes.",
    repos: ["kubernetes-sigs/agent-sandbox"],
  },
  {
    slug: "kueue",
    name: "Kueue",
    about: "Job queueing for Kubernetes.",
    repos: ["kubernetes-sigs/kueue"],
  },
  {
    slug: "qiskit",
    name: "Qiskit",
    about: "The documentation for IBM's quantum computing toolkit.",
    repos: ["Qiskit/documentation"],
  },
  {
    slug: "kepler",
    name: "Kepler",
    about: "The Kubernetes operator for Kepler, which measures energy use.",
    repos: ["sustainable-computing-io/kepler-operator"],
  },
  {
    slug: "perses",
    name: "Perses",
    about: "The core and community plugins for the Perses dashboard tool.",
    repos: ["perses/plugins"],
  },
  {
    slug: "percona",
    name: "Percona",
    about: "The docs for Percona's MySQL operator for Kubernetes.",
    repos: ["percona/k8spxc-docs"],
  },
  {
    slug: "cuda-quantum",
    name: "CUDA-Q",
    about: "NVIDIA's C++ and Python platform for quantum and classical programs.",
    repos: ["NVIDIA/cuda-quantum"],
  },
  {
    slug: "qbraid",
    name: "qBraid",
    about: "A quantum runtime framework that works across platforms.",
    repos: ["qBraid/qBraid"],
  },
  {
    slug: "vector",
    name: "Vector",
    about: "A pipeline for logs, metrics and other observability data.",
    repos: ["vectordotdev/vector"],
  },
  {
    slug: "kornia",
    name: "Kornia",
    about: "A geometric computer vision library for Python.",
    repos: ["kornia/kornia"],
  },
  {
    slug: "better-auth",
    name: "Better Auth",
    about: "An authentication framework for TypeScript.",
    repos: ["better-auth/better-auth"],
  },
  {
    slug: "crewai",
    name: "CrewAI",
    about: "A Python framework for multi-agent workflows.",
    repos: ["crewAIInc/crewAI"],
  },
  {
    slug: "docling",
    name: "Docling",
    about: "A document conversion tool. Its API service and job runner.",
    repos: ["docling-project/docling-serve", "docling-project/docling-jobkit"],
  },
  {
    slug: "concord",
    name: "Concord",
    about: "Live messaging between coding assistants.",
    repos: ["Get-Concord-AI/concord-mcp"],
  },
  {
    slug: "nanocoder",
    name: "Nanocoder",
    about: "A coding assistant for the terminal, built by a community collective.",
    repos: ["Nano-Collective/nanocoder"],
  },
  {
    slug: "bdk",
    name: "Bitcoin Dev Kit",
    about: "The language bindings for the Bitcoin Dev Kit.",
    repos: ["bitcoindevkit/bdk-ffi"],
  },
]

const earlierNames: Record<string, string> = {
  "ohs-foundation/android-fhir": "Android FHIR SDK",
  "scrapy/w3lib": "Scrapy w3lib",
  "questdb/questdb": "QuestDB",
  "tailwindlabs/tailwindcss": "Tailwind CSS",
  "appsmithorg/appsmith": "Appsmith",
  "symblai/Symbl-powered-Agora-RTE-app": "Symbl.ai",
}

/** One line of open-source.json. */
interface Pull {
  host?: string
  repo: string
  number: number
  status: string
  date: string
  /** Added lines, removed lines, files. */
  diff: number[]
  commit?: string
  /** Set when `commit` is a maintainer's merge commit that names my branch. */
  merge?: boolean
  title: string
  /** Set on a new row until its title has been written by hand. */
  new?: boolean
}

/** The pull requests worth a paragraph, by id. */
const writeUps: Record<string, NonNullable<Contribution["writeUp"]>> = {
  "grafana-pathfinder-app-2510": {
    summary:
      "Translations attach to block ids, and most pilot guides had none, so authors faced writing dozens by hand. Added a command that gives every translatable block and step a stable id without touching existing ones, validates the guide before it writes, and has a --check mode for CI.",
    tags: ["TypeScript", "CLI", "i18n"],
  },
  "grafana-pathfinder-app-2486": {
    summary:
      "Renaming a block by hand broke the section-completed conditions that point at it. The command rewrites every reference inside the package, writes nothing unless the whole package validates, and refuses with the file and key path when a translation would need moving by hand.",
    tags: ["TypeScript", "CLI", "Validation"],
  },
  "pictopy-1392": {
    summary:
      "Deleted folders left their face clusters visible in the gallery, and clustering never started on a first tagging pass. Four independent causes behind one report: a bootstrap gap in the incremental clustering branch, a missing HAVING filter that kept empty clusters queryable, a return-shape bug that made recluster raise before it could clear them, and a React Query cache tag that never invalidated.",
    tags: ["Python", "SQL", "React Query", "Debugging"],
  },
  "pictopy-1374": {
    summary:
      "The player's progress bar was invisible to assistive technology and its controls hid themselves while paused. Exposed the seek bar as a real slider with keyboard seeking, gave every control a state-aware label, and made hidden controls non-interactive rather than merely transparent.",
    tags: ["TypeScript", "React", "Accessibility", "Testing"],
  },
  "pictopy-1442": {
    summary:
      "Fork pull requests need maintainer approval, and that approval is all-or-nothing, so a 44-second lint job could never run without also releasing the expensive build jobs. Moved lint to its own pull_request_target workflow, hardened with empty permissions, no secrets, an explicit head checkout without credentials, and an install that runs no scripts.",
    tags: ["CI", "GitHub Actions", "Supply-chain safety"],
  },
  "pictopy-1295": {
    summary:
      "Scroll-to-zoom fell back to the library default in production because the custom wheel listener depended on an internal wrapper that was not always mounted on the first effect run. Attached the listener to a container the component owns instead, so zoom anchors to the cursor only on axes that actually overflow.",
    tags: ["TypeScript", "React", "Production debugging"],
  },
  "pictopy-1289": {
    summary:
      "Maintainers were manually chasing pull requests that had gone stale behind merge conflicts. Added a workflow that closes them once they have been conflicted and untouched long enough to be abandoned.",
    tags: ["CI", "Maintainer tooling"],
  },
  "pictopy-1349": {
    summary:
      "The frontend aborted every request after ten seconds, so reclustering a large library failed in the UI while the backend kept running to completion. Moved reclustering to a polled background job that refuses to start a second pass while one is running, and gave the slow search endpoints their own timeout.",
    tags: ["Python", "React", "Background jobs"],
  },
  "loom-758": {
    summary:
      "GraphQL schema files were indexed as plain text, so symbol, caller and outline queries found nothing in them. Added a parser lane that turns types and root operation fields into symbols, and field types and implements lists into edges.",
    tags: ["Python", "GraphQL", "Code indexing"],
  },
  "loom-929": {
    summary:
      "Go code that wanted agent memory had to hand-roll an HTTP call for each operation. Added a client on the standard library alone for set, get, search and delete, with typed results and an error type that carries the server's code, category and retry hint.",
    tags: ["Go", "SDK", "HTTP"],
  },
  "layer5-8337": {
    summary:
      "Moving the Layer5 site from Gatsby to Hugo needed a way to tell which live URLs the new site still serves. Built an inventory of all 1,483 URLs from the sitemap, the redirects and the deployed build, and a CI check that reports what is missing per collection, so each collection can become a hard gate once it is migrated.",
    tags: ["JavaScript", "CI", "Hugo", "Site migration"],
  },
  "awk-197": {
    summary:
      "A regex that did not compile, like /(/, crashed awk with a Rust panic. Matching now returns the error, so awk prints a diagnostic and exits with status 2, with tests that fail before the change.",
    tags: ["Rust", "Error handling"],
  },
  "optiland-1241": {
    summary:
      "There was no way to watch a lens design change while the optimizer worked on it. Added an observer that keeps a cheap copy of the design every few steps, then draws the lens beside the merit history as a GIF or MP4 once the run ends.",
    tags: ["Python", "NumPy", "Matplotlib"],
  },
  "ansible-openwisp2-632": {
    summary:
      "The cron jobs ran from root's crontab, so when the Django log rotated the new file belonged to root, and every process running as www-data then failed at startup. Moved the jobs to the application user, created the log ahead of time with the right owner, and added regression tests for both.",
    tags: ["Ansible", "Linux permissions", "Provisioning"],
  },
  "ente-14715": {
    summary:
      "When the program that launched the desktop app exited, every console write raised an error that the logger caught and wrote to the console again, so the app spun and grew its log without end. Ignoring failed writes to the closed pipes took a 10-second run from 7.3 s of CPU and a 33 MB log to 0.25 s and 441 bytes.",
    tags: ["Electron", "Node.js", "Debugging"],
  },
  "headlamp-8493": {
    summary:
      "The backend ignored release lookup errors other than not found, so an RBAC denial still let uninstall, rollback and upgrade answer 202 and run. Those handlers now answer 403 or 500, and the user check that had no deadline times out after 10 seconds, with tests against a fake API server.",
    tags: ["Go", "Kubernetes", "Helm"],
  },
  "xarray-11917": {
    summary:
      "Writing a CDF5 file without naming an engine raised a ValueError, because the default engine picker only knew four formats. It now accepts the fifth and picks netCDF4, the one backend that can write it.",
    tags: ["Python", "netCDF"],
  },
  "plugin-templates-181": {
    summary:
      "The pattern that finds special variables was built in a template literal, where \\S collapses to a plain S, so a variable named my_template_title was mistaken for template_title and using the template threw an error. Escaped it, removed the lint suppression that had been hiding the warning, and added a regression test.",
    tags: ["TypeScript", "Regex", "Testing"],
  },
  "plane-10232": {
    summary:
      "Twenty-seven selects, including work item priority, member role and module status, opened with Enter and then ignored every navigation key, because base-ui drives list navigation from a search input these selects do not have. The select now moves focus to the list when there is no search field, with tests that fail before the change.",
    tags: ["TypeScript", "React", "Accessibility", "Testing"],
  },
  "plane-10223": {
    summary:
      "On mobile, moving to another month or week kept the old selected day, so the list under the calendar went empty and quick add created work items on the wrong date. The selected day is now derived from the range on screen, including weeks with hidden weekends, and was checked step by step across every navigation control.",
    tags: ["TypeScript", "React", "Mobile"],
  },
  "rocket.chat-41121": {
    summary:
      "Attachment translation authenticated with DeepL's deprecated auth_key query parameter, which the API had stopped accepting. Switched it to the header-and-POST method the rest of the integration already used.",
    tags: ["TypeScript", "API integration"],
  },
  "googletest-4989": {
    summary:
      "GoogleTest prints filter, shard, and shuffle notes at startup with no way to silence them individually, which makes long filter strings drown the output. Added three independent boolean flags, each defaulting to the current behaviour.",
    tags: ["C++", "Testing"],
  },
}

export const contributionsLastVerified = source.verified

/** Which project a repository belongs to. */
const projectByRepo = new Map(upstreamProjects.flatMap((project) => project.repos.map((repo) => [repo, project.name])))

function fromPull(pull: Pull): Contribution {
  const { repo, number, date } = pull
  const id = `${repo.split("/").at(-1)?.toLowerCase()}-${number}`
  const gitlab = pull.host === "gitlab"
  const base = gitlab ? `https://gitlab.com/${repo}/-` : `https://github.com/${repo}`
  const [additions, deletions, files] = pull.diff

  const project = date < "2026" ? earlierNames[repo] : projectByRepo.get(repo)
  if (!project) throw new Error(`${repo} belongs to no project`)
  if (pull.new) throw new Error(`${id} still needs a title written by hand`)
  if (pull.status !== "merged" && pull.status !== "open") throw new Error(`${id} has status ${pull.status}`)
  if (pull.status === "merged" && !pull.commit) throw new Error(`${id} is merged but has no commit`)

  return {
    id,
    project,
    repo,
    title: pull.title,
    number,
    ref: `${gitlab ? "!" : "#"}${number}`,
    url: `${base}/${gitlab ? "merge_requests" : "pull"}/${number}`,
    status: pull.status,
    date,
    diff: { additions, deletions, files },
    commit: pull.commit
      ? {
          url: `${base}/commit/${pull.commit}`,
          short: pull.commit.slice(0, 7),
          label: pull.merge ? "merge commit" : "commit",
        }
      : undefined,
    writeUp: writeUps[id],
  }
}

const everything = (source.pulls as Pull[]).map(fromPull)

/** Everything since 2026. Newest first. */
export const contributions = everything.filter((c) => c.date >= "2026").sort((a, b) => b.date.localeCompare(a.date))

/** Hacktoberfest 2021 and 2022, kept out of the counts. */
export const earlierContributions = everything.filter((c) => c.date < "2026").sort((a, b) => b.date.localeCompare(a.date))

export const mergedContributions = contributions.filter((c) => c.status === "merged")
export const openContributions = contributions.filter((c) => c.status === "open")

/** Most recently merged first. */
export const latestMerged = mergedContributions[0]

function pick(ids: string[]) {
  return ids.map((id) => {
    const found = contributions.find((c) => c.id === id)
    if (!found) throw new Error(`Unknown contribution: ${id}`)
    return found
  })
}

/** Three picks for the homepage: two merged write-ups and the strongest open one. */
export const contributionHighlights = pick(["pictopy-1392", "ente-14715", "plane-10232"])

/** Six write-ups shown open at the top of the open source page. */
export const selectedContributions = pick([
  "pictopy-1392",
  "ente-14715",
  "headlamp-8493",
  "loom-758",
  "grafana-pathfinder-app-2510",
  "layer5-8337",
])
const selected = new Set(selectedContributions.map((c) => c.id))

/** What a merged pull request changed, as one line before and one line after. */
export const beforeAndAfter = (
  [
    ["ente-14715", "7.3 s of CPU and a 33 MB log in ten seconds", "0.25 s of CPU and a 441 byte log"],
    ["awk-197", "A broken regex like /(/ crashed awk", "An error message and exit status 2"],
    ["headlamp-8493", "Helm uninstall, rollback and upgrade ran after a denied lookup", "They stop with 403 or 500"],
    ["pictopy-1349", "Regrouping faces in a large library failed after ten seconds", "Runs in the background until it is done"],
    ["pictopy-1392", "Deleted folders left their faces in the gallery", "The faces go with the folder"],
    ["pictopy-1374", "Screen readers could not see the video progress bar", "A real slider that works from the keyboard"],
    ["loom-758", "GraphQL files were indexed as plain text", "Types, fields and links can be searched"],
    ["xarray-11917", "Saving a CDF5 file without naming an engine raised an error", "The right engine is picked and the file is written"],
    ["grafana-pathfinder-app-2510", "Dozens of block ids had to be written by hand", "One command adds them and checks the guide"],
    ["layer5-8337", "No way to tell which old links the new site had lost", "All 1,483 are listed and CI reports what is missing"],
  ] as const
).map(([id, before, after]) => {
  const [contribution] = pick([id])
  if (contribution.status !== "merged") throw new Error(`${id} is not merged`)
  return { contribution, before, after }
})

/** Contributions grouped under their project, most merged first. */
const writeUpOrder = Object.keys(writeUps)
export const contributionsByProject = upstreamProjects
  .map((project) => {
    const items = contributions.filter((c) => c.project === project.name)
    if (items.length === 0) throw new Error(`${project.name} has no contributions left`)
    const merged = items.filter((c) => c.status === "merged")
    const open = items.filter((c) => c.status === "open")
    const inOrder = [...merged, ...open]
    return {
      project,
      writeUps: inOrder
        .filter((c) => c.writeUp && !selected.has(c.id))
        .sort(
          (a, b) =>
            Number(a.status === "open") - Number(b.status === "open") ||
            writeUpOrder.indexOf(a.id) - writeUpOrder.indexOf(b.id),
        ),
      others: inOrder.filter((c) => !c.writeUp || selected.has(c.id)),
      merged: merged.length,
      open: open.length,
    }
  })
  .sort((a, b) => b.merged - a.merged || b.open - a.open)

{
  const ids = new Set(everything.map((c) => c.id))
  if (ids.size !== everything.length) throw new Error("Two contributions share an id")
  const stray = writeUpOrder.find((id) => !ids.has(id))
  if (stray) throw new Error(`Write-up without a contribution: ${stray}`)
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
