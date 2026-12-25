import type { Metadata } from "next"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { OpenHashTarget } from "@/components/open-hash-target"
import { SiteShell } from "@/components/site-shell"
import { ContactCTA } from "@/components/footer"
import { PageHeader } from "@/components/layout/page-header"
import { Section, SectionHeader } from "@/components/layout/section"
import { ContributionBadge, Lamp } from "@/components/ui/status-badge"
import { ExternalLink, TechList } from "@/components/ui/external-link"
import {
  beforeAndAfter,
  contributionCounts,
  contributionsByProject,
  contributionsLastVerified,
  earlierContributions,
  personalOpenSource,
  selectedContributions,
  type Contribution,
} from "@/lib/data/open-source"
import { pageMetadata, person } from "@/lib/data/site"

export const metadata: Metadata = pageMetadata({
  title: "Open Source Pull Requests",
  description:
    "Pull requests by Vanshaj Poonia to GitLab, Grafana, ORAS, OpenTelemetry, PictoPy, Kubescape and more, each with its status and the commit it landed as.",
  path: "/open-source",
})

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

function Diff({ diff }: { diff: Contribution["diff"] }) {
  return (
    <span className="whitespace-nowrap font-mono text-[13px] text-muted-foreground">
      <span className="text-foreground">+{diff.additions}</span> −{diff.deletions} · {diff.files}{" "}
      {diff.files === 1 ? "file" : "files"}
    </span>
  )
}

function Counts({ merged, open }: { merged: number; open: number }) {
  return (
    <span className="label inline-flex flex-wrap items-center gap-x-4 gap-y-1">
      {merged > 0 && (
        <span className="inline-flex items-center gap-2">
          <Lamp lit />
          {merged} merged
        </span>
      )}
      {open > 0 && (
        <span className="inline-flex items-center gap-2 text-muted-foreground">
          <Lamp lit={false} />
          {open} open
        </span>
      )}
    </span>
  )
}

/** A pull request worth a paragraph: problem, change, effect. */
function WriteUp({
  contribution,
  heading: Heading = "h3",
}: {
  contribution: Contribution
  heading?: "h3" | "h4"
}) {
  return (
    <li className="space-y-3.5 border-b border-border py-7 first:pt-0 last:border-b-0 last:pb-0">
      <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <ContributionBadge status={contribution.status} />
        <span className="font-mono text-[13px] text-muted-foreground">{formatDate(contribution.date)}</span>
      </p>
      <Heading className="text-lg font-medium leading-snug tracking-tight">{contribution.title}</Heading>
      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{contribution.writeUp?.summary}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {contribution.writeUp && <TechList items={contribution.writeUp.tags} />}
        <Diff diff={contribution.diff} />
      </div>
      <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <ExternalLink
          href={contribution.url}
          label={`${contribution.project} pull request ${contribution.number}`}
          className="font-mono text-[13px] text-muted-foreground"
        >
          {contribution.repo} {contribution.ref}
        </ExternalLink>
        <CommitLink contribution={contribution} />
      </p>
    </li>
  )
}

/** The same change in the project's own history. */
function CommitLink({ contribution }: { contribution: Contribution }) {
  if (!contribution.commit) return null
  return (
    <ExternalLink
      href={contribution.commit.url}
      label={`${contribution.commit.label} ${contribution.commit.short} in ${contribution.repo}`}
      className="font-mono text-[13px] text-muted-foreground"
    >
      {contribution.commit.label} {contribution.commit.short}
    </ExternalLink>
  )
}

/** One line per pull request: state, what it does, how big it was, and the commit it landed as. */
function PullRow({ contribution, showProject = false }: { contribution: Contribution; showProject?: boolean }) {
  const { title, ref, url, status, date, diff, commit, project } = contribution
  return (
    <li className="pull">
      <span className="pull-state">
        {showProject ? <b>{project}</b> : <ContributionBadge status={status} />}
        <span>{formatDate(date)}</span>
      </span>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">
        {title}
      </a>
      <span className="pull-meta">
        <span>
          +{diff.additions} −{diff.deletions} · {diff.files} {diff.files === 1 ? "file" : "files"}
        </span>
        <span>{ref}</span>
        {commit && (
          <a href={commit.url} target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">
            {commit.label} {commit.short}
          </a>
        )}
      </span>
    </li>
  )
}

/** What the project did before the change and what it does now. */
function ChangeRow({ row: { contribution, before, after } }: { row: (typeof beforeAndAfter)[number] }) {
  const { project, ref, url, title, date } = contribution
  return (
    <li className="change">
      <span className="change-source">
        <b>{project}</b>
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${title}, ${project} ${ref}`} aria-describedby="new-tab">
          {ref}
        </a>
        <span>{formatDate(date)}</span>
      </span>
      <span className="text-muted-foreground">
        <span className="sr-only">Before: </span>
        {before}
      </span>
      <span className="font-medium">
        <span className="sr-only">Now: </span>
        {after}
      </span>
    </li>
  )
}

type Group = (typeof contributionsByProject)[number]

/** One project, folded to a single row until someone wants its pull requests. */
function ProjectRow({ group: { project, writeUps, others, merged, open } }: { group: Group }) {
  return (
    <li className="border-b border-border">
      <details id={project.slug} className="group/row scroll-mt-24">
        <summary className="group/head grid cursor-pointer list-none gap-x-8 gap-y-1.5 py-4 sm:grid-cols-12 sm:items-baseline [&::-webkit-details-marker]:hidden">
          <h3 className="font-medium underline-offset-4 group-hover/head:underline sm:col-span-3">{project.name}</h3>
          <span className="text-sm text-muted-foreground sm:col-span-6">{project.about}</span>
          <span className="flex items-center gap-4 sm:col-span-3 sm:justify-end">
            <Counts merged={merged} open={open} />
            <ChevronDown aria-hidden="true" strokeWidth={1.75} className="ml-auto h-4 w-4 shrink-0 text-muted-foreground group-open/row:rotate-180 sm:ml-0" />
          </span>
        </summary>

        <div className="pb-10 pt-2">
          {project.membership && (
            <p className="mb-4 font-mono text-[13px] text-muted-foreground">{project.membership}</p>
          )}
          {writeUps.length > 0 && (
            <ol className="mb-4 border-t border-border pt-7">
              {writeUps.map((contribution) => (
                <WriteUp key={contribution.id} contribution={contribution} heading="h4" />
              ))}
            </ol>
          )}
          {others.length > 0 && (
            <ul className="border-t border-border">
              {others.map((contribution) => (
                <PullRow key={contribution.id} contribution={contribution} />
              ))}
            </ul>
          )}
          <ul className="flex flex-wrap gap-x-6 gap-y-1.5 pt-5">
            {project.repos.map((repo) => (
              <li key={repo}>
                <ExternalLink
                  href={`https://${project.host ?? "github.com"}/${repo}`}
                  label={`${repo} repository`}
                  className="font-mono text-[13px] text-muted-foreground"
                >
                  {repo}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </li>
  )
}

export default function OpenSourcePage() {
  const readings = [
    { label: "Merged", value: contributionCounts.merged, lamp: true },
    { label: "Open", value: contributionCounts.open, lamp: false },
    { label: "Projects", value: contributionCounts.projects },
    { label: "First PR", value: earlierContributions.at(-1)?.date.slice(0, 4) ?? "" },
  ]

  return (
    <SiteShell>
      <PageHeader
        title="Working inside codebases I did not design."
        intro={
          <p>
            Every entry below is a pull request I wrote for someone else&apos;s project. Forks are not
            contributions and are not listed, and neither are pull requests that were closed without merging.
            Each merged one links to the commit it landed as. Status is checked against the GitHub and GitLab
            APIs rather than assumed.
          </p>
        }
      >
        <dl className="grid max-w-3xl grid-cols-2 border-l border-t border-border sm:grid-cols-4">
          {readings.map((reading) => (
            <div key={reading.label} className="border-b border-r border-border px-4 py-3.5">
              <dt className="label inline-flex items-center gap-2 text-muted-foreground">
                {reading.lamp !== undefined && <Lamp lit={reading.lamp} />}
                {reading.label}
              </dt>
              <dd className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight">{reading.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl font-mono text-[13px] text-muted-foreground">
          Counts cover 2026 onward. The {contributionCounts.earlier} docs pull requests from 2021 and 2022 are
          listed separately at the end. Status verified {contributionsLastVerified}.
        </p>
      </PageHeader>

      <Section width="wide" size="sm">
        <OpenHashTarget />
        <span id="new-tab" hidden>
          opens in a new tab
        </span>
        <SectionHeader title="Before and after" description="Ten merged changes, by what they did for the people using the project." />
        <div aria-hidden="true" className="change label hidden text-muted-foreground sm:grid">
          <span>Project</span>
          <span>Before</span>
          <span>Now</span>
        </div>
        <ul className="border-t border-border sm:border-t-0">
          {beforeAndAfter.map((row) => (
            <ChangeRow key={row.contribution.id} row={row} />
          ))}
        </ul>
      </Section>

      <Section width="wide" className="border-t border-border">
        <SectionHeader title="Six worth reading" description="The problem, the change and what it did." />
        <ol className="grid gap-x-12 lg:grid-cols-2 lg:[&>li:nth-child(2)]:pt-0 lg:[&>li:nth-last-child(2)]:border-b-0">
          {selectedContributions.map((contribution) => (
            <WriteUp key={contribution.id} contribution={contribution} />
          ))}
        </ol>
      </Section>

      <Section width="wide" className="border-t border-border">
        <SectionHeader
          title="Merged work"
          description="Open a project to see its pull requests and the commit each one landed as. A merge commit carries the name of the maintainer who merged it and names my branch."
        />
        <ol className="border-t border-border">
          {contributionsByProject.filter((group) => group.merged > 0).map((group) => (
            <ProjectRow key={group.project.slug} group={group} />
          ))}
        </ol>
      </Section>

      <Section width="wide" className="border-t border-border">
        <SectionHeader title="Still open" description="Projects where nothing of mine is merged yet." />
        <ol className="border-t border-border">
          {contributionsByProject.filter((group) => group.merged === 0).map((group) => (
            <ProjectRow key={group.project.slug} group={group} />
          ))}
        </ol>
      </Section>

      <Section width="wide" className="border-t border-border">
        <SectionHeader
          title="Where it started"
          description="Hacktoberfest 2021 and 2022. Security policies, contributing guides, a code of conduct and a typo fix, all merged. Small changes, kept for the record rather than shown as engineering."
        />
        <ul className="border-t border-border">
          {earlierContributions.map((contribution) => (
            <PullRow key={contribution.id} contribution={contribution} showProject />
          ))}
        </ul>
      </Section>

      <Section width="wide" className="border-t border-border">
        <SectionHeader
          title="Personal open source"
          description="My own public repositories. A different thing from contributing to a project you did not start, so they are counted separately."
        />

        <ul className="grid gap-4 md:grid-cols-3">
          {personalOpenSource.map((repo) => (
            <li key={repo.repo} className="flex flex-col gap-3 rounded-md border border-border p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium">{repo.name}</h3>
                <span className="label text-muted-foreground">{repo.language}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{repo.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs">
                <ExternalLink href={repo.url} label={`${repo.name} on GitHub`} className="text-muted-foreground">
                  Source
                </ExternalLink>
                {repo.caseStudy && (
                  <Link href={repo.caseStudy} className="text-primary transition-colors hover:text-foreground">
                    Case study
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          <ExternalLink href={person.github} label="GitHub profile" className="text-primary">
            View all repositories
          </ExternalLink>
        </p>
      </Section>

      <ContactCTA />
    </SiteShell>
  )
}
