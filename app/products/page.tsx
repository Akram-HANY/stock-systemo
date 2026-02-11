"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";

type Category = { id: number; name: string };
type Product = { id: number; name: string; categoryId: number };

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  useEffect(() => {
    setProducts(getData("products"));
    setCategories(getData("categories"));
  }, []);

  const openAdd = () => {
    setName("");
    setCategoryId("");
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (p: Product) => {
    setName(p.name);
    setCategoryId(p.categoryId);
    setEditing(p);
    setIsOpen(true);
  };

  const save = () => {
    if (!name.trim() || categoryId === "") return;

    let updated: Product[];
    if (editing) {
      updated = products.map((p) =>
        p.id === editing.id ? { ...p, name, categoryId } : p
      );
    } else {
      updated = [...products, { id: Date.now(), name, categoryId }];
    }

    setProducts(updated);
    setData("products", updated);
    close();
  };

  const close = () => {
    setIsOpen(false);
    setName("");
    setCategoryId("");
    setEditing(null);
  };

  const getCategoryName = (id: number) =>
    categories.find((c) => c.id === id)?.name || "-";

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Product
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Category</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="p-2">{p.name}</td>
              <td className="p-2">{getCategoryName(p.categoryId)}</td>
              <td className="p-2 text-right space-x-2">
                <button
                  onClick={() => openEdit(p)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteProduct(p)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add/Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-xl font-bold mb-4">
              {editing ? "Edit Product" : "Add Product"}
            </h3>

            <input
              className="w-full border p-2 mb-3"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <select
              className="w-full border p-2 mb-4"
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={close}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>
              <button
                onClick={save}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      <ConfirmModal
        isOpen={!!deleteProduct}
        message={`Are you sure you want to delete "${deleteProduct?.name}"?`}
        onCancel={() => setDeleteProduct(null)}
        onConfirm={() => {
          if (deleteProduct) {
            const updated = products.filter((x) => x.id !== deleteProduct.id);
            setProducts(updated);
            setData("products", updated);
            setDeleteProduct(null);
          }
        }}
      />
    </div>
  );
}
