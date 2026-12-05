import type { ProductModule } from '../../types'

const module: ProductModule = {
  product: {
    id: 'residentbook',
    sortOrder: 5,
    name: 'ResidentBook — Property Management Platform',
    shortDescription:
      'Under development: a modern property management application with new features for residents, units, and day‑to‑day operations.',
    description:
      'ResidentBook is under development as a modern property management application with new features for property teams and residential communities. It is designed to organize resident records, unit information, and operational workflows in one place — helping managers stay organized while residents stay informed as the product takes shape on our edge stack.',
    highlights: [
      'Modern property management app with new features for apartments, condos, and housing communities',
      'Resident and unit profiles with operational workflows for managers and staff',
      'Secure, role-aware access for managers and residents (in progress)',
      'Built to run on Cloudflare’s global edge with a React dashboard',
    ],
    architectureLayers: [
      { label: 'FE', value: 'React + TypeScript · Vite · Cloudflare Pages' },
      { label: 'API', value: 'Cloudflare Workers · Hono.js · JWT Auth' },
      { label: 'DB', value: 'Cloudflare D1 · Encrypted resident & unit records' },
      { label: 'INFRA', value: 'Cloudflare Edge Network · Wrangler CLI · Pages CI/CD' },
    ],
    stackTags: [
      'React',
      'TypeScript',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Hono.js',
      'Cloudflare Pages',
      'PropTech',
    ],
    liveUrl: '#contact',
    liveLabel: 'Get notified',
    logo: { kind: 'image', src: '/products/residentbook.png', size: 96 },
    cardTone: 'default',
    status: { label: 'Under Development', tone: 'dev' },
  },
}

export default module
