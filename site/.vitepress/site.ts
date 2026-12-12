// Site-wide settings, shared by the config, the Node helpers and the checks.
export const SITE = {
  title: 'Curio',
  description: 'A guide to Curio, a dataflow framework for collaborative urban visual analytics',
  hostname: 'https://curio.urbantk.org',
  // The hosted app.
  app: 'https://flow.urbantk.org',
  repo: 'https://github.com/urban-toolkit/curio',
  // In-depth documentation lives in the curio repo; guide pages link into it from their frontmatter.
  docs: 'https://github.com/urban-toolkit/curio/blob/main/',
  siteRepo: 'https://github.com/urban-toolkit/curio.urbantk.org',
  urbantk: 'https://urbantk.org',
  paper: 'https://arxiv.org/abs/2408.06139',
  discord: 'https://discord.gg/ajT6wF8TmN',
  // Open Graph image for pages that have none of their own.
  image: '/media/brand/curio-social.png',
  // Sidebar groups, in order.
  groups: [
    { id: 'getting-started', title: 'Getting started' },
    { id: 'using', title: 'Using Curio' },
    { id: 'extending', title: 'Extending Curio' },
  ],
  // The logos show under the funding line on the home page (scripts/media/sponsors.mjs makes them); a logo
  // with black ink has a dark version.
  funding: {
    lead: 'Curio has been supported by:',
    sponsors: [
      {
        name: 'National Science Foundation (NSF)',
        url: 'https://www.nsf.gov',
        logo: { light: '/media/sponsors/nsf.webp' },
        awards: [
          { id: '2320261', url: 'https://www.nsf.gov/awardsearch/showAward?AWD_ID=2320261' },
          { id: '2330565', url: 'https://www.nsf.gov/awardsearch/showAward?AWD_ID=2330565' },
          { id: '2411223', url: 'https://www.nsf.gov/awardsearch/showAward?AWD_ID=2411223' },
          { id: '2609250', url: 'https://www.nsf.gov/awardsearch/showAward?AWD_ID=2609250' },
        ],
      },
      {
        name: 'Discovery Partners Institute (DPI)',
        url: 'https://dpi.uillinois.edu',
        logo: { light: '/media/sponsors/dpi.webp', dark: '/media/sponsors/dpi-dark.webp' },
      },
      {
        name: 'IDOT',
        url: 'https://idot.illinois.gov',
        logo: { light: '/media/sponsors/idot.webp', dark: '/media/sponsors/idot-dark.webp' },
      },
      {
        name: 'Spencer Foundation',
        url: 'https://www.spencer.org',
        logo: { light: '/media/sponsors/spencer.webp', dark: '/media/sponsors/spencer-dark.webp' },
      },
    ],
  },
  // Both logos are black, so dark mode shows them inverted.
  institutions: [
    { name: 'Electronic Visualization Laboratory', url: 'https://evl.uic.edu', logo: '/media/institutions/evl.png' },
    { name: 'UIC Computer Science', url: 'https://cs.uic.edu/', logo: '/media/institutions/uic.png' },
  ],
} as const

export type GroupId = (typeof SITE.groups)[number]['id']
