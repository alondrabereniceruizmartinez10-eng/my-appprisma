import { NextRequest, NextResponse } from "next/server"
import { DeleteProductUseCase } from "@/modules/products/application/delete-product.usecase"
import { PrismaProductRepository } from "@/modules/products/infrastructure/prismaProduct.repository"

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const repository = new PrismaProductRepository()
    const useCase = new DeleteProductUseCase(repository)
    await useCase.execute(id)

    return NextResponse.json(
      { message: "Producto eliminado correctamente" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error al eliminar producto:", error)
    return NextResponse.json(
      { message: "Error al eliminar el producto" },
      { status: 500 }
    )
  }
}
