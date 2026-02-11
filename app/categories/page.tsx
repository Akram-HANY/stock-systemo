"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";

type Category = { id: number; name: string };

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);

  useEffect(() => {
    setCategories(getData("categories"));
  }, []);

  const openAdd = () => {
    setName("");
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (c: Category) => {
    setName(c.name);
    setEditing(c);
    setIsOpen(true);
  };

  const save = () => {
    if (!name.trim()) return;

    let updated: Category[];
    if (editing) {
      updated = categories.map((c) =>
        c.id === editing.id ? { ...c, name } : c
      );
    } else {
      updated = [...categories, { id: Date.now(), name }];
    }

    setCategories(updated);
    setData("categories", updated);
    close();
  };

  const close = () => {
    setIsOpen(false);
    setName("");
    setEditing(null);
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Categories</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Category
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id} className="border-b">
              <td className="p-2">{c.name}</td>
              <td className="p-2 text-right space-x-2">
                <button
                  onClick={() => openEdit(c)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteCategory(c)}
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
              {editing ? "Edit Category" : "Add Category"}
            </h3>
            <input
              className="w-full border p-2 mb-4"
              placeholder="Category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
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
        isOpen={!!deleteCategory}
        message={`Are you sure you want to delete "${deleteCategory?.name}"?`}
        onCancel={() => setDeleteCategory(null)}
        onConfirm={() => {
          if (deleteCategory) {
            const updated = categories.filter((x) => x.id !== deleteCategory.id);
            setCategories(updated);
            setData("categories", updated);
            setDeleteCategory(null);
          }
        }}
      />
    </div>
  );
}
