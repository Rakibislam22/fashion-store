"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createProductAction,
  updateProductAction,
  deleteProductAction,
  toggleProductStockAction,
} from "@/app/actions/products";
import type { Product } from "@/types/product";

export default function DashboardProductsClient({
  products,
}: {
  products: Product[];
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const isFormOpen = showCreateForm || editingProduct !== null;

  const openCreateForm = () => {
    setEditingProduct(null);
    setError(null);
    setShowCreateForm((prev) => !prev);
  };

  const openEditForm = (product: Product) => {
    setShowCreateForm(false);
    setError(null);
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setShowCreateForm(false);
    setEditingProduct(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const result = editingProduct
      ? await updateProductAction(editingProduct.id, formData)
      : await createProductAction(formData);

    setIsSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    formRef.current?.reset();
    closeForm();
    router.refresh();
  };

  const handleToggleStock = async (product: Product) => {
    setBusyId(product.id);
    await toggleProductStockAction(product.id, !product.inStock);
    setBusyId(null);
    router.refresh();
  };

  const handleDelete = async (id: number) => {
    setBusyId(id);
    await deleteProductAction(id);
    if (editingProduct?.id === id) {
      closeForm();
    }
    setBusyId(null);
    router.refresh();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
            Catalog Management
          </p>
          <h1 className="font-display text-3xl mt-1">
            Products ({products.length})
          </h1>
        </div>
        <button
          onClick={isFormOpen ? closeForm : openCreateForm}
          className="btn btn-primary btn-sm rounded-none"
        >
          {isFormOpen ? "Close Form" : "+ Add Product"}
        </button>
      </div>

      {isFormOpen && (
        <form
          key={editingProduct ? `edit-${editingProduct.id}` : "create"}
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-base-200 border border-base-300 p-6 space-y-4"
        >
          <h2 className="font-display text-xl">
            {editingProduct
              ? `Edit Product #${editingProduct.id}`
              : "New Product"}
          </h2>

          {error && (
            <div role="alert" className="alert alert-error rounded-none text-sm">
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Product Name
              </label>
              <input
                name="name"
                type="text"
                required
                defaultValue={editingProduct?.name ?? ""}
                placeholder="Linen Summer Shirt"
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Category
              </label>
              <input
                name="category"
                type="text"
                required
                defaultValue={editingProduct?.category ?? ""}
                placeholder="Panjabi, T-Shirts, Dresses, Jackets..."
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Price (৳)
              </label>
              <input
                name="price"
                type="number"
                required
                min={1}
                defaultValue={editingProduct?.price ?? ""}
                placeholder="1490"
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Image URL (Unsplash or https://)
              </label>
              <input
                name="image"
                type="url"
                required
                defaultValue={editingProduct?.image ?? ""}
                placeholder="https://images.unsplash.com/photo-..."
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Colors (comma-separated)
              </label>
              <input
                name="colors"
                type="text"
                defaultValue={
                  editingProduct?.colors.join(", ") ?? "Black, White"
                }
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-medium mb-1">
                Sizes (comma-separated)
              </label>
              <input
                name="sizes"
                type="text"
                defaultValue={
                  editingProduct?.sizes.join(", ") ?? "S, M, L, XL"
                }
                className="input input-bordered input-sm w-full bg-base-100 rounded-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-sans text-xs font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              required
              rows={3}
              defaultValue={editingProduct?.description ?? ""}
              placeholder="Describe fabric, fit, and styling..."
              className="textarea textarea-bordered w-full bg-base-100 rounded-none text-sm"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer font-sans text-sm">
            <input
              type="checkbox"
              name="inStock"
              defaultChecked={editingProduct ? editingProduct.inStock : true}
              className="checkbox checkbox-primary checkbox-sm rounded-none"
            />
            <span>In Stock</span>
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeForm}
              className="btn btn-ghost btn-sm rounded-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary btn-sm rounded-none"
            >
              {isSubmitting ? (
                <span className="loading loading-spinner loading-xs" />
              ) : editingProduct ? (
                "Update Product"
              ) : (
                "Save Product"
              )}
            </button>
          </div>
        </form>
      )}

      {/* Products Table */}
      <div className="bg-base-200 border border-base-300 overflow-x-auto">
        <table className="table font-sans text-sm">
          <thead>
            <tr className="border-base-300">
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-base-300">
                <td>
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-12 bg-base-300 flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <Link
                        href={`/products/${product.id}`}
                        className="font-medium hover:text-primary"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-base-content/50">
                        ID #{product.id}
                      </p>
                    </div>
                  </div>
                </td>
                <td>{product.category}</td>
                <td className="font-medium">৳{product.price}</td>
                <td>
                  <button
                    onClick={() => handleToggleStock(product)}
                    disabled={busyId === product.id}
                    className={`badge badge-sm rounded-none cursor-pointer ${
                      product.inStock ? "badge-success" : "badge-error"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </button>
                </td>
                <td className="text-right space-x-1">
                  <button
                    onClick={() => openEditForm(product)}
                    disabled={busyId === product.id}
                    className="btn btn-ghost btn-xs text-primary rounded-none"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={busyId === product.id}
                    className="btn btn-ghost btn-xs text-error rounded-none"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
