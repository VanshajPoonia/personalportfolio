import { education, experience } from "@/lib/data/experience"
import { getCaseStudyProjects } from "@/lib/data/projects"
import { person, positioning, primaryNav, secondaryNav, siteUrl } from "@/lib/data/site"
import { workbenchPosts } from "@/lib/data/workbench"

export const dynamic = "force-static"

// Atlas runs for one organisation, so it stays out of the summary.
const leftOut = new Set(["project-management-atlas"])

export function GET() {
  const roles = experience.filter((item) => item.current && item.slug !== "open-source")
  const studies = getCaseStudyProjects().filter((project) => !leftOut.has(project.slug))
  const lines = [
    `# ${person.name}`,
    "",
    `> ${person.title} based in ${person.location}, India. ${positioning.lede}`,
    "",
    ...roles.map((item) => `- Now: ${item.role} at ${item.organisation} (${item.period})`),
    `- Studying: ${education.degree} at ${education.institution} (${education.period})`,
    `- Email: ${person.email}`,
    "",
    "## Pages",
    "",
    ...[...primaryNav, ...secondaryNav].map((item) => `- [${item.label}](${siteUrl}${item.href}): ${item.description}`),
    `- [Résumé (PDF)](${siteUrl}${person.resume})`,
    "",
    "## Case studies",
    "",
    ...studies.map((project) => `- [${project.title}](${siteUrl}/work/${project.slug}): ${project.tagline}`),
    "",
    "## Notes",
    "",
    ...workbenchPosts.map((post) => `- [${post.title}](${siteUrl}/workbench/${post.slug}) (${post.date})`),
    "",
    "## Profiles",
    "",
    `- [GitHub](${person.github})`,
    `- [LinkedIn](${person.linkedin})`,
    `- [X](${person.x})`,
  ]
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
