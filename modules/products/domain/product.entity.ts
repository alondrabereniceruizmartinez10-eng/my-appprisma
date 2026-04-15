export interface Product {
  id: string
  sku: string
  name: string
  description?: string
  imgUrl?: string
  price: number
  stock: number
  active: boolean
}