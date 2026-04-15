import { NextResponse } from "next/server"
import { CreateProductUseCase } from "@/modules/products/application/create-product.usecase"
import { PrismaProductRepository } from "@/modules/products/infrastructure/prismaProduct.repository"

export async function POST(req: Request) {
  const body = await req.json()

  const repository = new PrismaProductRepository()
  const useCase = new CreateProductUseCase(repository)

  const product = await useCase.execute(body)

  return NextResponse.json(product)
}