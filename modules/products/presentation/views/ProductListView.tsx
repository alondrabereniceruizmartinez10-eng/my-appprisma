"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@heroui/button"
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card"
import { Image } from "@heroui/image"
import { Chip } from "@heroui/chip"
import { Eye, Pencil, Trash2, Plus } from "lucide-react"

interface Props {
  products: any[]
}

export default function ProductListView({ products }: any) {
  const [productList, setProductList] = useState(products)
  const [loading, setLoading] = useState(false)

  const onDelete = async (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      setLoading(true)
      try {
        const response = await fetch(`/api/products/${id}`, {
          method: "DELETE",
        })
        if (response.ok) {
          setProductList(productList.filter((p: any) => p.id !== id))
        } else {
          alert("Error al eliminar el producto")
        }
      } catch (error) {
        alert("Error al eliminar el producto")
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Productos</h1>
          </div>
          <Link href="/products/new">
            <Button 
              isIconOnly
              className="rounded-full w-16 h-16 bg-blue-600 text-white hover:bg-blue-700"
              size="lg"
            >
              <Plus size={28} />
            </Button>
          </Link>
        </div>

        {/* Validación de productos vacíos */}
        {productList.length === 0 ? (
          <Card className="bg-gray-800 shadow-xl border border-gray-700">
            <CardBody className="py-12 text-center">
              <p className="text-gray-400 text-lg mb-4">No hay productos registrados</p>
              <Link href="/products/new">
                <Button color="primary">
                  Crear primer producto
                </Button>
              </Link>
            </CardBody>
          </Card>
        ) : (
          /* Grid de productos */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {productList.map((product: any) => (
              <Card key={product.id} className="bg-gray-800 border border-gray-700 h-full flex flex-col hover:shadow-lg transition-shadow">
                
                {/* Imagen */}
                <CardHeader className="flex-col !items-start p-0 h-40 bg-gray-700 overflow-hidden">
                  {product.imgUrl ? (
                    <img
                      alt={product.name}
                      className="z-0 w-full h-full object-cover hover:scale-110 transition-transform"
                      src={product.imgUrl}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none"
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                      <p className="text-3xl mb-1">📦</p>
                    </div>
                  )}
                </CardHeader>

                {/* Contenido */}
                <CardBody className="overflow-visible py-2 px-3 flex-grow">
                  
                  {/* SKU Chip */}
                  <Chip 
                    size="sm" 
                    variant="flat" 
                    color="primary"
                    className="w-fit mb-1 text-xs"
                  >
                    {product.sku}
                  </Chip>

                  {/* Nombre */}
                  <h3 className="font-bold text-sm text-white line-clamp-2">
                    {product.name}
                  </h3>

                  {/* Precio y Stock */}
                  <div className="grid grid-cols-2 gap-2 my-2">
                    <div>
                      <p className="text-xs text-gray-400 font-semibold">Precio</p>
                      <p className="text-base font-bold text-blue-400">${product.price.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold">Stock</p>
                      <p className={`text-base font-bold ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {product.stock}
                      </p>
                    </div>
                  </div>

                  {/* Status Chip */}
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold w-fit ${
                    product.active 
                      ? 'bg-blue-500 bg-opacity-30 text-blue-300' 
                      : 'bg-red-500 bg-opacity-30 text-red-300'
                  }`}>
                    {product.active ? "✓ Activo" : "✗ Inactivo"}
                  </div>
                </CardBody>

                {/* Botones de acción */}
                <div className="gap-2 pt-2 px-2 pb-2 bg-gray-600 bg-opacity-50 rounded-lg flex justify-center mx-2 mb-2">
                  <Link href={`/products/${product.id}`} className="flex-1">
                    <Button 
                      fullWidth
                      isIconOnly
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                      title="Ver producto"
                    >
                      <Eye size={16} />
                    </Button>
                  </Link>
                  <Link href={`/products/${product.id}/edit`} className="flex-1">
                    <Button 
                      fullWidth
                      isIconOnly
                      size="sm"
                      className="bg-yellow-600 hover:bg-yellow-700 text-white rounded-md"
                      title="Editar producto"
                    >
                      <Pencil size={16} />
                    </Button>
                  </Link>
                  <Button 
                    fullWidth
                    isIconOnly
                    size="sm"
                    className="bg-red-600 hover:bg-red-700 text-white rounded-md"
                    onClick={() => onDelete(product.id)}
                    disabled={loading}
                    title="Eliminar producto"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}