'use server'

//funcion que se encarga de guardar un producto nuevo en la base de datos, utilizando el caso de uso CreateProductUseCase y el repositorio PrismaProductRepository.
import { CreateProductUseCase } from "@/modules/products/application/create-product.usecase"
import { PrismaProductRepository } from "@/modules/products/infrastructure/prismaProduct.repository"
import { Product } from "../../domain/product.entity"
import { UpdateProductUseCase } from "../../application/update-product.usecase"

export async function saveProductAction(product: Product): Promise<Product> {
    const repository = new PrismaProductRepository()
    try {
        if (!product.id) {
            const useCase = new CreateProductUseCase(repository)
            return useCase.execute(product)
        }
        else{
            const useCase = new UpdateProductUseCase(repository)
            return useCase.execute(product)
        }
    } catch (error: any) {
        // Detectar error de constraint único en SKU
        if (error.code === 'P2002' && error.meta?.target?.includes('sku')) {
            throw new Error('El SKU ya existe. Por favor, usa un SKU diferente.')
        }
        throw error
    }

}