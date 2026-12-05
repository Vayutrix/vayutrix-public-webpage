import type { ProductModule } from '../../types'

const module: ProductModule = {
  product: {
    id: 'vayubuzz',
    sortOrder: 1,
    name: 'VayuBuzz — Local Smart E‑Marketing',
    shortDescription:
      'Smart, low‑budget e‑marketing to help small businesses grow locally and stay in touch with customers.',
    description:
      'Coming soon for small businesses that want to grow locally and stay close to their customers. VayuBuzz delivers smart, low‑budget e‑marketing so you can boost foot traffic, run campaigns, and keep your community in the loop — without enterprise tools or enterprise cost.',
    highlights: [
      'Campaign tools sized for local small businesses and neighborhood brands',
      'Stay in touch with customers through simple, smart e‑marketing workflows',
      'Low‑budget friendly — grow locally without heavy marketing spend',
      'Business profile, contacts, and templates in one mobile‑first workspace',
    ],
    architectureLayers: [
      { label: 'FE', value: 'React + TypeScript · Vite · Cloudflare Pages' },
      { label: 'API', value: 'Cloudflare Workers · Hono.js · JWT Auth · Turnstile' },
      { label: 'DB', value: 'Cloudflare D1 · R2 assets · Queues & Cron for dispatch' },
      { label: 'INFRA', value: 'Cloudflare Edge Network · Wrangler CLI · Pages CI/CD' },
    ],
    stackTags: [
      'React',
      'TypeScript',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Hono.js',
      'Cloudflare Pages',
      'E‑Marketing',
    ],
    liveUrl: '#contact',
    liveLabel: 'Get notified',
    logo: { kind: 'image', src: '/products/vayubuzz.png', size: 96 },
    cardTone: 'default',
    status: { label: 'Coming Soon', tone: 'soon' },
  },
}

export default module
