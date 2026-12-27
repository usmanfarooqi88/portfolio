import { caseStudies } from './caseStudies'

export const BASE_URL = 'https://www.usmanfarooqi.com'
export const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-default.jpg`

export const DEFAULT_OG_IMAGE_ALT = 'Usman Zahid Farooqi — Senior Product Designer'

export interface RouteMeta {
  path: string
  title: string
  description: string
  ogType: 'website' | 'article'
  ogImage: string
  ogImageAlt?: string
  ogImageDimensions?: {
    width: number
    height: number
  }
}

const DEFAULT_OG_IMAGE_DIMENSIONS = { width: 1200, height: 630 }

function absImage(src: string): string {
  return src.startsWith('http') ? src : `${BASE_URL}${src}`
}

const staticRoutes: RouteMeta[] = [
  {
    path: '/',
    title: 'Usman Zahid Farooqi - Senior Product Designer',
    description:
      'Senior Product Designer with 7+ years crafting clear, scalable products. Specialising in SaaS, FinTech, PropTech, design systems, and bilingual Arabic/English (RTL) interface design.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageDimensions: DEFAULT_OG_IMAGE_DIMENSIONS,
  },
  {
    path: '/about',
    title: 'About | Usman Zahid Farooqi | Senior Product Designer',
    description:
      'Senior Product Designer with 7+ years of experience in SaaS, AI products, PropTech, FinTech, and complex digital experiences. Based in Lahore, Pakistan.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageDimensions: DEFAULT_OG_IMAGE_DIMENSIONS,
  },
  {
    path: '/contact',
    title: 'Contact | Usman Zahid Farooqi | Senior Product Designer',
    description:
      'Get in touch with Usman Zahid Farooqi. Open to senior product design roles, selected collaborations, and conversations about AI-powered products and design systems.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageDimensions: DEFAULT_OG_IMAGE_DIMENSIONS,
  },
  {
    path: '/work',
    title: 'Work | All Projects | Usman Zahid Farooqi',
    description:
      'Complete portfolio of product design, design systems, web, and visual and editorial work by Usman Zahid Farooqi, beyond the curated homepage shortlist.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageDimensions: DEFAULT_OG_IMAGE_DIMENSIONS,
  },
]

const caseStudyRoutes: RouteMeta[] = caseStudies.map((cs) => {
  const base: RouteMeta = {
    path: cs.slug === 'wanderly-ai-travel-planner' ? '/work/wanderly' : `/case-studies/${cs.slug}`,
    title: cs.seoTitle ? `${cs.seoTitle} | Usman Zahid Farooqi` : `${cs.title}: ${cs.subtitle} | Usman Zahid Farooqi`,
    description: cs.description,
    ogType: 'article' as const,
    ogImage: absImage(cs.heroImage),
  }
  if (cs.slug === 'rak-properties') {
    return {
      ...base,
      ogImage: `${BASE_URL}/images/case-studies/rak-properties/og.jpg`,
      ogImageAlt: 'RAK Properties app redesign: phone screens for guests, residents and landlords',
      ogImageDimensions: { width: 1200, height: 630 },
    }
  }
  return base
})

const skrewwwTechnicalRoute: RouteMeta = {
  path: '/case-studies/skrewww-design-system/technical',
  title: 'Skrewww: Technical Deep Dive | Usman Zahid Farooqi',
  description:
    'Token chain, parity evidence, React API excerpts, Guard validation rules, and component contracts behind the Skrewww design system.',
  ogType: 'article',
  ogImage: absImage('/images/case-studies/skrewww/hero.jpg'),
  ogImageDimensions: DEFAULT_OG_IMAGE_DIMENSIONS,
}

export const routeMeta: RouteMeta[] = [...staticRoutes, skrewwwTechnicalRoute, ...caseStudyRoutes]

export function getRouteMeta(path: string): RouteMeta | undefined {
  return routeMeta.find((r) => r.path === path)
}

export const homeRouteMeta = staticRoutes[0]
