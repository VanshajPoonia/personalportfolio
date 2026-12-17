import { experience } from "@/lib/data/experience"
import { person, positioning, siteUrl } from "@/lib/data/site"

/**
 * JSON-LD generators. Every node points at one Person `@id`, so search engines
 * see one person across the home page, About, case studies and notes.
 */

export const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`

function personNode() {
  const current = experience.find((item) => item.current && item.slug !== "open-source")
  return {
    "@type": "Person",
    "@id": personId,
    name: person.name,
    url: siteUrl,
    jobTitle: person.title,
    description: positioning.metaDescription,
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Jodhpur", addressRegion: "Rajasthan", addressCountry: "IN" },
    // `affiliation` rather than `alumniOf`: the degree is in progress, not conferred.
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology Jodhpur",
      url: "https://iitj.ac.in",
    },
    ...(current ? { worksFor: { "@type": "Organization", name: current.organisation } } : {}),
    sameAs: [person.github, person.linkedin, person.x],
    knowsAbout: ["Full-stack web development", "AI systems", "Systems programming", "Machine learning"],
  }
}

const personRef = { "@type": "Person", "@id": personId, name: person.name, url: siteUrl }

export function generatePersonStructuredData() {
  return { "@context": "https://schema.org", ...personNode() }
}

export function generateProfilePageStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/about`,
    name: `About ${person.name}`,
    isPartOf: { "@id": websiteId },
    mainEntity: personNode(),
  }
}

export function generateWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: person.name,
    url: siteUrl,
    description: positioning.metaDescription,
    inLanguage: "en",
    author: { "@id": personId },
    publisher: { "@id": personId },
  }
}

export function generateProjectStructuredData(project: {
  title: string
  summary: string
  slug: string
  technologies: string[]
  github?: string
  deploymentUrl?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/work/${project.slug}`,
    codeRepository: project.github,
    programmingLanguage: project.technologies,
    author: personRef,
    ...(project.deploymentUrl ? { targetProduct: { "@type": "WebApplication", url: project.deploymentUrl } } : {}),
  }
}

export function generateNoteStructuredData(note: { title: string; summary: string; slug: string; date: string }) {
  const url = `${siteUrl}/workbench/${note.slug}`
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    author: personRef,
  }
}

export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/**
 * Renders a JSON-LD block. The data is generated in this file from typed
 * content, never from user input, but `<` is still escaped so a stray `</script>`
 * in future copy cannot break out of the tag.
 */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") }
}
