"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";

type Supplier = {
  id: number;
  name: string;
  contact: string;
  email: string;
};

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [deleteSupplier, setDeleteSupplier] = useState<Supplier | null>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");

  // Load suppliers from LocalStorage
  useEffect(() => {
    setSuppliers(getData("suppliers") || []);
  }, []);

  // Open Add Modal
  const openAdd = () => {
    setName("");
    setContact("");
    setEmail("");
    setEditing(null);
    setIsOpen(true);
  };

  // Open Edit Modal
  const openEdit = (s: Supplier) => {
    setName(s.name);
    setContact(s.contact);
    setEmail(s.email);
    setEditing(s);
    setIsOpen(true);
  };

  // Save Add/Edit
  const save = () => {
    if (!name.trim()) return;

    let updated: Supplier[];
    if (editing) {
      updated = suppliers.map((s) =>
        s.id === editing.id ? { ...s, name, contact, email } : s
      );
    } else {
      updated = [...suppliers, { id: Date.now(), name, contact, email }];
    }

    setSuppliers(updated);
    setData("suppliers", updated);
    setIsOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Suppliers</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Supplier
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Contact</th>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {(suppliers || []).map((s) => (
            <tr key={s.id} className="border-b">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.contact}</td>
              <td className="p-2">{s.email}</td>
              <td className="p-2 text-right space-x-2">
                <button
                  onClick={() => openEdit(s)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteSupplier(s)}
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
              {editing ? "Edit Supplier" : "Add Supplier"}
            </h3>

            <input
              type="text"
              placeholder="Name"
              className="w-full border p-2 mb-3"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Contact"
              className="w-full border p-2 mb-3"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsOpen(false)}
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
        isOpen={!!deleteSupplier}
        message={`Are you sure you want to delete this supplier?`}
        onCancel={() => setDeleteSupplier(null)}
        onConfirm={() => {
          if (deleteSupplier) {
            const updated = (suppliers || []).filter((x) => x.id !== deleteSupplier.id);
            setSuppliers(updated);
            setData("suppliers", updated);
            setDeleteSupplier(null);
          }
        }}
      />
    </div>
  );
}
