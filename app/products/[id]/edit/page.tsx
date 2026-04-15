import { GetProductUseCase } from "@/modules/products/application/get-product.usecase"
import { PrismaProductRepository } from "@/modules/products/infrastructure/prismaProduct.repository"
import ProductEditView from "@/modules/products/presentation/views/ProductEditView"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const repository = new PrismaProductRepository()
  const useCase = new GetProductUseCase(repository)
  const product = await useCase.execute(id)

  return <ProductEditView product={product} />
}