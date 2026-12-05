export type ProductArchitectureLayer = {
  label: string
  value: string
}

export type Product = {
  id: string
  /** Lower sorts first */
  sortOrder?: number
  name: string
  /** Short blurb shown on the grid card */
  shortDescription?: string
  description: string
  highlights: string[]
  architectureLayers: ProductArchitectureLayer[]
  stackTags: string[]
  liveUrl: string
  liveLabel: string
  logo?: {
    kind: 'image'
    src: string
    /** Display size in px (default 38) */
    size?: number
  }
  logoEmoji?: string
  /** Card background stripe: omit for default white card */
  cardTone?: 'default' | 'alt'
  status?: {
    label: string
    tone?: 'live' | 'soon' | 'dev'
  }
}

export type ProductModule = {
  product: Product
}
