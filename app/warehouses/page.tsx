"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";

type Warehouse = { id: number; name: string };

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [name, setName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Warehouse | null>(null);
  const [deleteWarehouse, setDeleteWarehouse] = useState<Warehouse | null>(null);

  useEffect(() => {
    setWarehouses(getData("warehouses"));
  }, []);

  const openAdd = () => {
    setName("");
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (w: Warehouse) => {
    setName(w.name);
    setEditing(w);
    setIsOpen(true);
  };

  const save = () => {
    if (!name.trim()) return;

    let updated: Warehouse[];
    if (editing) {
      updated = warehouses.map((w) =>
        w.id === editing.id ? { ...w, name } : w
      );
    } else {
      updated = [...warehouses, { id: Date.now(), name }];
    }

    setWarehouses(updated);
    setData("warehouses", updated);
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
        <h2 className="text-2xl font-bold">Warehouses</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Warehouse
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
          {warehouses.map((w) => (
            <tr key={w.id} className="border-b">
              <td className="p-2">{w.name}</td>
              <td className="p-2 text-right space-x-2">
                <button
                  onClick={() => openEdit(w)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteWarehouse(w)}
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
              {editing ? "Edit Warehouse" : "Add Warehouse"}
            </h3>
            <input
              className="w-full border p-2 mb-4"
              placeholder="Warehouse name"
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
        isOpen={!!deleteWarehouse}
        message={`Are you sure you want to delete "${deleteWarehouse?.name}"?`}
        onCancel={() => setDeleteWarehouse(null)}
        onConfirm={() => {
          if (deleteWarehouse) {
            const updated = warehouses.filter((x) => x.id !== deleteWarehouse.id);
            setWarehouses(updated);
            setData("warehouses", updated);
            setDeleteWarehouse(null);
          }
        }}
      />
    </div>
  );
}
