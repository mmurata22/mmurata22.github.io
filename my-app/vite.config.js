import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://mmurata22.github.io'
const SITE_NAME = 'Michele Murata | Portfolio'
const OG_IMAGE = `${SITE_URL}/og-image.jpg`

// Title and description for each page, used for browser tabs, search results,
// and link previews (LinkedIn, Slack, iMessage, etc.).
const pages = {
  '/': {
    title: 'Michele Murata | Portfolio',
    description: 'Frontend developer and VR engineer focused on human factors, simulation, and UI/UX. Computer Science at Lehigh University.',
  },
  '/work': {
    title: 'Selected Work | Michele Murata',
    description: 'Software engineering, VR research, UX/UI case studies, game development, and graphic design work.',
  },
  '/about': {
    title: 'About | Michele Murata',
    description: 'Computer Science student at Lehigh University with a Graphic Design minor, building digital experiences that feel human.',
  },
  '/contact': {
    title: 'Contact | Michele Murata',
    description: 'Get in touch about software engineering, VR, and UX opportunities.',
  },
  '/work/sera': {
    title: 'Sera Financial | Michele Murata',
    description: 'Frontend web development case study: onboarding flows, data visualization dashboards, and a landing page redesign in React and TypeScript.',
  },
  '/work/ssi': {
    title: 'Stereotyping Social Interactions (VR) | Michele Murata',
    description: 'VR case study: designing an onboarding UI system that guides non-gamers through a social psychology research simulation.',
  },
  '/work/fukushima': {
    title: 'Gaussian Fourier Pyramid Research | Michele Murata',
    description: 'Computational photography research at the Nagoya Institute of Technology, reproducing edge-preserving filter algorithms in MATLAB.',
  },
  '/work/nhi': {
    title: 'Nano|Human Interfaces Lab | Michele Murata',
    description: 'XR research at Lehigh University: AR/VR scanning workflows, HoloLens training, and digital heritage.',
  },
  '/work/nhi-project-1': {
    title: 'Digital Heritage: The Bronze Chinese Arch | Michele Murata',
    description: 'Photogrammetry, retopology, and AR deployment to make a fragile bronze artifact viewable up close.',
  },
  '/work/rivr': {
    title: 'RiVR Lab | Michele Murata',
    description: 'Immersive VR simulations for STEM education, converted from WebGL to standalone Meta Quest headsets.',
  },
  '/work/unisource': {
    title: 'uniSource | Michele Murata',
    description: "Full-stack curriculum platform for Lehigh's CS department with hash-based data sync and embedded HTML fragments.",
  },
  '/work/ourion': {
    title: 'Ourion | Michele Murata',
    description: 'Computer vision startup project that identifies and categorizes recyclable materials in real time.',
  },
  '/work/bambuxr': {
    title: 'Bambu X1C WebXR Training Shell | Michele Murata',
    description: 'Browser-based VR training scene built with React Three Fiber and WebXR, with desktop and mobile fallbacks.',
  },
  '/work/wayfinding-kiosk': {
    title: 'Book-It: Library Wayfinding Kiosk | Michele Murata',
    description: 'UX/UI case study: observation research, journey mapping, branding, and a high-fidelity kiosk prototype that finds a book and its shelf.',
  },
  '/work/patient-portal': {
    title: 'Mobile Patient Portal | Michele Murata',
    description: 'UX/UI case study: a mobile-first appointment booking flow and interactive Figma prototype for a healthcare portal concept.',
  },
  '/work/project-fantasy': {
    title: 'Project Fantasy | Michele Murata',
    description: 'Game UI and technical art for a team-built Unreal Engine game: settings and HUD screens, skin weights, enemy retexture, and decals.',
  },
  '/work/sports-icons': {
    title: 'Sports Iconography Set | Michele Murata',
    description: 'A graphic design process for creating blocky, geometric sports icons in Adobe Illustrator.',
  },
}

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function metaTags(route, { title, description }) {
  const url = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ].join('\n  ')
}

// GitHub Pages only knows about real files, so every route except "/" used to be
// served by 404.html (HTTP 404), which breaks link previews and search indexing.
// After the build, write a real HTML file per route (e.g. work/ssi.html, which
// GitHub Pages serves at /work/ssi with a 200 status), each with its own meta tags.
function staticRoutePages() {
  let outDir
  return {
    name: 'static-route-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const titleTag = /<title>[\s\S]*?<\/title>/
      const routes = Object.keys(pages)
      for (const [route, meta] of Object.entries(pages)) {
        const html = template.replace(titleTag, metaTags(route, meta))
        const files = route === '/' ? ['index.html'] : [`${route.slice(1)}.html`]
        // A route that is also a folder (e.g. /work, which contains /work/ssi) gets an
        // index.html inside that folder too, so it resolves either way.
        if (route !== '/' && routes.some((r) => r.startsWith(`${route}/`))) {
          files.push(`${route.slice(1)}/index.html`)
        }
        for (const file of files) {
          const target = path.join(outDir, file)
          fs.mkdirSync(path.dirname(target), { recursive: true })
          fs.writeFileSync(target, html)
        }
      }
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...Object.keys(pages).map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n')
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), staticRoutePages()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html'
      }
    }
  }
})
