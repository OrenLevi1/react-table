import axios from 'axios'

const BASE = 'https://dummyjson.com'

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
}: {
  page?: number
  limit?: number
  search?: string
  category?: string
}): Promise<ProductsResponse> {
  const skip = (page - 1) * limit

  if (category) {
    const url = `${BASE}/products/category/${encodeURIComponent(category)}`
    const res = await axios.get<ProductsResponse>(url, { params: { limit, skip } })
    return res.data
  }

  if (search) {
    const url = `${BASE}/products/search`
    const res = await axios.get<ProductsResponse>(url, { params: { q: search, limit, skip } })
    return res.data
  }

  const url = `${BASE}/products`
  const res = await axios.get<ProductsResponse>(url, { params: { limit, skip } })
  return res.data
}

export type Category = {
  slug: string
  name: string
  url: string
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await axios.get<Category[]>(`${BASE}/products/categories`)
  return res.data
}
