import { Product } from "../domain/product.entity"
import { ProductRepository } from "../domain/product.repository"

export class CreateProductUseCase {
  constructor(private repository: ProductRepository) {}

  async execute(data: Omit<Product, "id">) {
    return this.repository.create(data)
  }
}