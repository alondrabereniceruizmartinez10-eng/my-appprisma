"use client"

import ProductForm from "../components/ProductForm"

export default function ProductEditView({ product }: any) {
  const handleSubmit = async (data: any) => {
    await fetch(`/api/product/${product.id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  return <ProductForm initialData={product} onSubmit={handleSubmit} />
}