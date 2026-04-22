export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  images?: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'cmoney-ai-system',
    name: 'CMONEY AI Income System',
    description: 'Complete AI-powered income system with automated tools, viral content scripts, and step-by-step guidance to turn attention into income.',
    priceInCents: 2900, // $29.00
  },
]
