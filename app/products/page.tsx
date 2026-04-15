import { ListProductsUseCase } from "@/modules/products/application/list-products.usecase"
import { DeleteProductUseCase } from "@/modules/products/application/delete-product.usecase"
import ProductListView from "@/modules/products/presentation/views/ProductListView"
import { PrismaProductRepository } from "@/modules/products/infrastructure/prismaProduct.repository"

export default async function Page() {
  const repository = new PrismaProductRepository()
  const listUseCase = new ListProductsUseCase(repository)
  const deleteUseCase = new DeleteProductUseCase(repository)

  const products = await listUseCase.execute()

  return <ProductListView products={products}/>
}