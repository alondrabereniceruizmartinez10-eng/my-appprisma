"use client"

import { useRouter } from "next/navigation"
import ProductForm from "../components/ProductForm"

export default function ProductCreateView() {
  const router = useRouter()

  const handleSubmit = async (data: any) => {
    await fetch("/api/product/save", {
      method: "POST",
      body: JSON.stringify(data),
    })
    router.push("/products")
  }

  return <ProductForm onSubmit={handleSubmit} />
}