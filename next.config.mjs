const isProd = process.env.NODE_ENV === "production"

// Inline scripts stay allowed because static pages cannot carry nonces.
// vercel.live covers the preview toolbar.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://vercel.live${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://vercel.live https://vercel.com",
  "font-src 'self' data: https://vercel.live",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://vercel.live",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  isProd ? "upgrade-insecure-requests" : "",
]
  .filter(Boolean)
  .join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
]

/**
 * Redirects cover every public route the V2 site had. Each old URL either
 * lands on the page that now owns its content or on the closest surviving
 * destination. Nothing 404s that used to resolve, and no rule targets a path
 * that is itself redirected, so there are no loops.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },

  async redirects() {
    return [
      // www also serves the site, so send it to the bare domain the canonicals name
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.vanshajpoonia.com" }],
        destination: "https://vanshajpoonia.com/:path*",
        permanent: true,
      },
      // Projects became Work. Case-study slugs are unchanged, so the catch-all
      // carries them across; it is listed after the index rule so /projects
      // itself is not swallowed by it.
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },

      // Timeline was a generic developer journey. The professional half is now
      // Experience; the learning half is in the Archive.
      { source: "/timeline", destination: "/experience", permanent: true },

      // The standalone Now page is a section of About.
      { source: "/now", destination: "/about#now", permanent: true },

      // Learning maps and the graveyard both described earlier work.
      { source: "/learning", destination: "/archive", permanent: true },
      { source: "/workbench/graveyard", destination: "/archive", permanent: true },

      // Blueprints were designs for unbuilt systems: now the Workbench
      // incubator, with slugs preserved.
      { source: "/blueprints", destination: "/workbench#incubator", permanent: true },
      { source: "/blueprints/:slug", destination: "/workbench/incubator/:slug", permanent: true },

      // Artifacts never had a downloadable file behind it; every entry was a
      // placeholder. Its content belongs with the projects and notes it
      // described.
      { source: "/artifacts", destination: "/workbench", permanent: true },

      // The global roadmap is gone. Per-project status lives on the work page.
      { source: "/roadmap", destination: "/work", permanent: true },

      // The Lab is folded into Workbench; its OS explainer is now a section of
      // the ChronoOS case study.
      { source: "/lab", destination: "/workbench", permanent: true },
      { source: "/lab/os-boot-flow", destination: "/work/chronosapien#boot-flow", permanent: true },

      // The blog held template filler rather than authored writing. Workbench
      // is where the real notes are.
      { source: "/blog", destination: "/workbench", permanent: true },
      { source: "/blog/:slug", destination: "/workbench", permanent: true },

      // Introduction was an About page under another name.
      { source: "/introduction", destination: "/about", permanent: true },

      // The one incubator study that described this site's own content layer,
      // in the vocabulary of the V2 information architecture it was built for:
      // artifacts, blueprints, timelines, learning maps. The system it proposed
      // shipped, so it was neither unbuilt nor accurate, and it is gone. Its URL
      // is not.
      { source: "/workbench/incubator/developer-lab-cms", destination: "/workbench#incubator", permanent: true },
    ]
  },
}

export default nextConfig
