"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";

type Product = { id: number; name: string };
type Warehouse = { id: number; name: string };
type Stock = { productId: number; warehouseId: number; quantity: number };

export default function StockPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [stock, setStock] = useState<Stock[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Stock | null>(null);
  const [deleteStock, setDeleteStock] = useState<Stock | null>(null);

  const [productId, setProductId] = useState<number | "">("");
  const [warehouseId, setWarehouseId] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number>(0);

  useEffect(() => {
    setProducts(getData("products"));
    setWarehouses(getData("warehouses"));
    setStock(getData("stock"));
  }, []);

  const openAdd = () => {
    setProductId("");
    setWarehouseId("");
    setQuantity(0);
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (s: Stock) => {
    setProductId(s.productId);
    setWarehouseId(s.warehouseId);
    setQuantity(s.quantity);
    setEditing(s);
    setIsOpen(true);
  };

  const save = () => {
    if (productId === "" || warehouseId === "") return;

    let updated: Stock[];
    if (editing) {
      updated = stock.map((s) =>
        s === editing ? { productId, warehouseId, quantity } : s
      );
    } else {
      updated = [...stock, { productId, warehouseId, quantity }];
    }

    setStock(updated);
    setData("stock", updated);
    setIsOpen(false);
  };

  const getProductName = (id: number) =>
    products.find((p) => p.id === id)?.name || "-";
  const getWarehouseName = (id: number) =>
    warehouses.find((w) => w.id === id)?.name || "-";

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Stock</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Stock
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2">Product</th>
            <th className="p-2">Warehouse</th>
            <th className="p-2">Quantity</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {stock.map((s, i) => (
            <tr key={i} className="border-b">
              <td className="p-2">{getProductName(s.productId)}</td>
              <td className="p-2">{getWarehouseName(s.warehouseId)}</td>
              <td className="p-2">{s.quantity}</td>
              <td className="p-2 text-right space-x-2">
                <button
                  onClick={() => openEdit(s)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteStock(s)}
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
              {editing ? "Edit Stock" : "Add Stock"}
            </h3>

            <select
              className="w-full border p-2 mb-3"
              value={productId}
              onChange={(e) => setProductId(Number(e.target.value))}
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <select
              className="w-full border p-2 mb-3"
              value={warehouseId}
              onChange={(e) => setWarehouseId(Number(e.target.value))}
            >
              <option value="">Select Warehouse</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              min={0}
              className="w-full border p-2 mb-4"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              placeholder="Quantity"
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
        isOpen={!!deleteStock}
        message={`Are you sure you want to delete this stock entry?`}
        onCancel={() => setDeleteStock(null)}
        onConfirm={() => {
          if (deleteStock) {
            const updated = stock.filter((x) => x !== deleteStock);
            setStock(updated);
            setData("stock", updated);
            setDeleteStock(null);
          }
        }}
      />
    </div>
  );
}
