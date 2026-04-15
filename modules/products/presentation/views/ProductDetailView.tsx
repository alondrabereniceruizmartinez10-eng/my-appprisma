"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@heroui/button"
import { ArrowLeft, Pencil } from "lucide-react"

export default function ProductDetailView({ product }: any) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-gray-800 shadow-xl rounded-lg overflow-hidden">
        
        {/* Header con título */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>
        </div>

        {/* Contenido */}
        <div className="p-8">
          
          {/* Imagen */}
          {product.imgUrl && (
            <div className="mb-8">
              <img 
                src={product.imgUrl} 
                alt={product.name}
                className="w-full h-64 object-cover rounded-lg border border-gray-700"
              />
            </div>
          )}

          {/* Grid de información */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase">ID</h3>
              <p className="mt-1 text-lg text-gray-200 font-mono">{product.id}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase">SKU</h3>
              <p className="mt-1 text-lg text-gray-200 font-mono">{product.sku}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase">Precio</h3>
              <p className="mt-1 text-2xl font-bold text-blue-400">${product.price.toFixed(2)}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase">Stock</h3>
              <p className="mt-1 text-lg text-gray-200">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  product.stock > 0 
                    ? 'bg-green-900 text-green-300' 
                    : 'bg-red-900 text-red-300'
                }`}>
                  {product.stock} unidades
                </span>
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-medium text-gray-400 uppercase">Estado</h3>
              <p className="mt-1">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  product.active 
                    ? 'bg-blue-900 text-blue-300' 
                    : 'bg-gray-700 text-gray-300'
                }`}>
                  {product.active ? "Activo" : "Inactivo"}
                </span>
              </p>
            </div>
          </div>

          {/* Descripción */}
          {product.description && (
            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-400 uppercase mb-2">Descripción</h3>
              <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex gap-3 border-t border-gray-700 pt-6">
            <Link href={`/products/${product.id}/edit`}>
              <Button 
                      fullWidth
                      isIconOnly
                      size="lg"
                      className="rounded-full w-14 h-14 border-gray-600"
                      title="Editar producto"
                    >
                      <Pencil size={24} />
              </Button>
            </Link>
            
            <Button
              isIconOnly
              color="default"
              variant="bordered"
              size="lg"
              className="rounded-full w-14 h-14 border-gray-600"
              onClick={() => router.back()}
              title="Volver atrás"
            >
              <ArrowLeft size={24} />
            </Button>

            <Link href="/products" className="ml-auto">
              <Button 
                isIconOnly
                color="default"
                variant="bordered"
                size="lg"
                className="rounded-full w-14 h-14 border-gray-600"
                title="Ir a lista de productos"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                </svg>
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}