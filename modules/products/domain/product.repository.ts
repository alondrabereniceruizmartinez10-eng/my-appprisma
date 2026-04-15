import { Product } from "./product.entity"

export interface ProductRepository {
  create(product: Omit<Product, "id">): Promise<Product>
  update(id: string, product: Partial<Product>): Promise<Product>
  delete(id: string): Promise<void>
  findById(id: string): Promise<Product | null>
  findAll(): Promise<Product[]>
}