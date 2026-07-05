export const SortDirection = {
  ASC: 'asc',
  DESC: 'desc',
} as const

export type SortDirection = typeof SortDirection[keyof typeof SortDirection]

export const PageSize = {
  SMALL: 5,
  MEDIUM: 10,
  LARGE: 20,
} as const

export type PageSize = typeof PageSize[keyof typeof PageSize]

export const CategorySlug = {
  BEAUTY: 'beauty',
  FRAGRANCES: 'fragrances',
  FURNITURE: 'furniture',
} as const

export type CategorySlug = typeof CategorySlug[keyof typeof CategorySlug]

export const SortOptions = [
  { value: '', label: 'No sort' },
  { value: 'title', label: 'Title' },
  { value: 'price', label: 'Price' },
  { value: 'rating', label: 'Rating' },
] as const

export type SortOption = typeof SortOptions[number]
