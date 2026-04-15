import { prisma } from "@/lib/prisma"
import { ProductRepository } from "../domain/product.repository"
import { Product } from "../domain/product.entity"

export class PrismaProductRepository implements ProductRepository {

  async create(data: Omit<Product, "id">): Promise<Product> {

    const product = await prisma.product.create({
      data: {
        sku: data.sku,
        name: data.name,
        description: data.description,
        imgUrl: data.imgUrl,
        price: Number(data.price),
        stock: Number(data.stock),
        active: data.active,
      }
    });

    return {
      ...product,
      description: product.description || undefined,
      imgUrl: product.imgUrl || undefined,
    };
  }

  async update(id: string, data: Partial<Product>): Promise<Product> {

    const product = await prisma.product.update({
      where: { id },
      data: {
        sku: data.sku,
        name: data.name,
        description: data.description,
        imgUrl: data.imgUrl,
        price: data.price !== undefined ? Number(data.price) : undefined,
        stock: data.stock !== undefined ? Number(data.stock) : undefined,
        active: data.active,
      },
    })

    return {
      ...product,
      description: product.description || undefined,
      imgUrl: product.imgUrl || undefined,
    };
  }

  async delete(id: string): Promise<void> {
    await prisma.product.delete({
      where: { id },
    });
  }

  async findById(id: string): Promise<Product | null> {

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) return null;

    return {
      ...product,
      description: product.description || undefined,
      imgUrl: product.imgUrl || undefined,
    };
  }

  async findAll(): Promise<Product[]> {

    const products = await prisma.product.findMany({
      orderBy: { name: "asc" },
    });

    return products.map(product => ({
      ...product,
      description: product.description || undefined,
      imgUrl: product.imgUrl || undefined,
    }));
  }
}