import { projects, type Project } from './projects'

/**
 * Homepage hero carousel — top 3 featured, visually prominent.
 * Shown in the sticky horizontal WorkCarousel.
 */
export const FEATURED_PRODUCT_IDS = [
  'skrewww',
  'happytenant-landlord',
  'rak-properties',
] as const

/**
 * Homepage “More work” section — quieter compact treatment below the carousel.
 * Keep every project accessible; nothing is deleted.
 */
export const MORE_WORK_IDS = [
  'wanderly',
  'danat-behavior',
  'happytenant-tenant',
  'heard-app',
  'nhr-hotels',
  'nozul-website',
] as const

/**
 * Secondary “Earlier Visual & Editorial Work” : annual reports and visual systems.
 */
export const EDITORIAL_WORK_IDS = [
  'riyad-2021',
  'almarai-2021',
  'mobily-2024',
  'stc-2024',
] as const

export type FeaturedProductId = (typeof FEATURED_PRODUCT_IDS)[number]

export function getProjectsByIds(ids: readonly string[]): Project[] {
  return ids
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p))
}

export function getFeaturedProductWork(): Project[] {
  return getProjectsByIds(FEATURED_PRODUCT_IDS)
}

export function getMoreWork(): Project[] {
  return getProjectsByIds(MORE_WORK_IDS)
}

export function getEditorialWork(): Project[] {
  return getProjectsByIds(EDITORIAL_WORK_IDS)
}
