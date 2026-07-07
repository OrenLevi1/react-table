import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL

export type Product = {
  id: number
  title: string
  description: string
  price: number
  discountPercentage?: number
  rating?: number
  stock?: number
  brand?: string
  category?: string
  thumbnail?: string
}

export type ProductsResponse = {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export async function fetchProducts({
  page = 1,
  limit = 10,
  search = '',
  category,
  sortBy,
  order,
}: {
  page?: number
  limit?: number
  search?: string
  category?: string
  sortBy?: string
  order?: 'asc' | 'desc'
}): Promise<ProductsResponse> {
  const res = await axios.get<ProductsResponse>(`${BASE}/products`, {
    params: { page, limit, q: search, category, sortBy, order },
  })
  return res.data
}

export type Category = {
  slug: string
  name: string
  url: string
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await axios.get<Category[]>(`${BASE}/categories`)
  return res.data
}
