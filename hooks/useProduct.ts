"use client";

import { useEffect, useState } from "react";
import { useCategories } from "@/hooks/useCategories";
import { createProduct, editProduct } from "@/services/Product/product.service";
import { Product } from "@/types/product";

export function useProduct(editingProduct: Product | null) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: "",
    stock: "",
    images: [] as File[],
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const isEditMode: boolean = editingProduct !== null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isEditMode) {
      const res = await createProduct(formData); //service
      if (!res.ok) {
        alert("Create Product Failed");
        return;
      }
      alert("Product Created");
    }

    if (isEditMode) {
      try {
        const res = await editProduct(editingProduct?.id, formData);

        console.log("Updated Product:", res);

        alert("Product Updated");
      } catch (error: any) {
        console.log("Edit Product Error:", error);
        alert(error.message);
      }
    }
  };

  useEffect(() => {
    if (!editingProduct) return;

    setFormData({
      name: editingProduct.name,
      description: editingProduct.description ?? "",
      price: editingProduct.price.toString(),
      categoryId: editingProduct.categoryId.toString(),
      stock: editingProduct.stock.toString(),
      images: [],
    });
  }, [editingProduct]);

  const { categories } = useCategories();

  return {
    formData,
    handleChange,
    handleImageChange,
    handleSubmit,
    categories,
  };
}
