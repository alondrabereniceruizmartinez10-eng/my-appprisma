"use client"

import { useState } from "react"
import { saveProductAction } from "../actions/save-product.action"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@heroui/button"
import { Check, X } from "lucide-react"

export default function ProductForm({ initialData }: any) {

    const router = useRouter()
    const isEditing = initialData?.id

    const [form, setForm] = useState(initialData || {
        sku: "",
        name: "",
        description: "",
        imgUrl: "",
        price: 0,
        stock: 0,
        active: true,
    })

    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e: any) => {
        const { name, type, checked, value } = e.target
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        try {
            const savedProduct = await saveProductAction({
                ...form,
                price: Number(form.price),
                stock: Number(form.stock),
            })
            if (savedProduct) {
                router.push("/products")
            }
        } catch (err: any) {
            setError(err.message || "Error al guardar el producto")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="bg-gray-800 shadow-2xl rounded-lg p-8">

                    <h1 className="text-3xl font-bold text-white mb-2">
                        {isEditing ? "Editar Producto" : "Crear Nuevo Producto"}
                    </h1>
                    <p className="text-gray-400 mb-8">
                        {isEditing ? "Actualiza los datos del producto" : "Completa los datos del nuevo producto"}
                    </p>

                    {error && (
                        <div className="bg-red-900 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* URL de Imagen */}
                        <div>
                            <label htmlFor="imgUrl" className="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                            <input
                                type="url"
                                name="imgUrl"
                                id="imgUrl"
                                placeholder="https://ejemplo.com/imagen.jpg"
                                onChange={handleChange}
                                value={form.imgUrl}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                            />
                            {form.imgUrl && (
                                <div className="mt-4">
                                    <p className="text-sm text-gray-400 mb-2">Vista previa:</p>
                                    <img
                                        src={form.imgUrl}
                                        alt="Preview"
                                        className="h-40 w-40 object-cover rounded-lg border border-gray-600 shadow-lg"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = "none"
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* SKU */}
                        <div>
                            <label htmlFor="sku" className="block text-sm font-medium text-gray-300 mb-2">SKU</label>
                            <input
                                type="text"
                                name="sku"
                                id="sku"
                                placeholder="Ej: AGUA-001"
                                onChange={handleChange}
                                value={form.sku}
                                required
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                            />
                        </div>

                        {/* Nombre */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nombre del Producto</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                placeholder="Ej: Agua embotellada 1L"
                                onChange={handleChange}
                                value={form.name}
                                required
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                            />
                        </div>

                        {/* Descripción */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                            <textarea
                                name="description"
                                id="description"
                                placeholder="Descripción detallada del producto..."
                                onChange={handleChange}
                                value={form.description}
                                rows={4}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder-gray-500"
                            />
                        </div>

                        {/* Precio y Stock */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">Precio</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-3 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        name="price"
                                        id="price"
                                        placeholder="0.00"
                                        step="0.01"
                                        onChange={handleChange}
                                        value={form.price}
                                        required
                                        className="w-full pl-8 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="stock" className="block text-sm font-medium text-gray-300 mb-2">Stock</label>
                                <input
                                    type="number"
                                    name="stock"
                                    id="stock"
                                    placeholder="0"
                                    onChange={handleChange}
                                    value={form.stock}
                                    required
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                                />
                            </div>
                        </div>

                        {/* Estado */}
                        <div className="flex items-center space-x-3 bg-gray-700 p-4 rounded-lg border border-gray-600">
                            <input
                                type="checkbox"
                                name="active"
                                id="active"
                                checked={form.active}
                                onChange={handleChange}
                                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 bg-gray-600 border-gray-500"
                            />
                            <label htmlFor="active" className="text-sm font-medium text-gray-300">
                                Producto Activo
                            </label>
                        </div>

                        {/* Botones */}
                        <div className="flex gap-3 pt-6">
                            <Button
                                type="submit"
                                disabled={loading}
                                size="lg"
                                className="flex-1 font-semibold bg-green-600 hover:bg-green-700 text-white"
                            >
                                {isEditing ? "Actualizar Producto" : "Guardar Producto"}
                            </Button>
                            <Link href="/products" className="flex-1">
                                <Button
                                    fullWidth
                                    size="lg"
                                    className="bg-red-600 hover:bg-red-700 text-white font-semibold border-0"
                                >
                                    Cancelar
                                </Button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}