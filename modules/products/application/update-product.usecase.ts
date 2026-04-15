import { Product } from "../domain/product.entity";
import { ProductRepository } from "../domain/product.repository";

export class UpdateProductUseCase {
  constructor(private repository: ProductRepository) {}

  async execute(product: Product) {
    return this.repository.update(product.id, product)
  }
}