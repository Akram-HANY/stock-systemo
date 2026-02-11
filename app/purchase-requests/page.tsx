"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";
import ConfirmModal from "../components/ConfirmModal";
import PurchaseRequestItem from "../components/PurchaseRequestItem";

type Product = { id: number; name: string };
type Warehouse = { id: number; name: string };
type Supplier = { id: number; name: string };
type Stock = { productId: number; warehouseId: number; quantity: number };
type PurchaseRequest = {
  id: number;
  productId: number;
  warehouseId: number;
  supplierId: number;
  quantity: number;
  status: "Pending" | "Approved";
};

export default function PurchaseRequestsPage() {
  // State
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [stock, setStock] = useState<Stock[]>([]);
  const [requests, setRequests] = useState<PurchaseRequest[]>([]);

  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<PurchaseRequest | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<PurchaseRequest | null>(null);

  const [productId, setProductId] = useState<number | "">("");
  const [warehouseId, setWarehouseId] = useState<number | "">("");
  const [supplierId, setSupplierId] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number>(0);

  // Load initial data
  useEffect(() => {
    setProducts(getData("products") || []);
    setWarehouses(getData("warehouses") || []);
    setSuppliers(getData("suppliers") || []);
    setStock(getData("stock") || []);
    setRequests(getData("purchaseRequests") || []);
  }, []);

  // Open Add Modal
  const openAdd = () => {
    setProductId("");
    setWarehouseId("");
    setSupplierId("");
    setQuantity(0);
    setEditing(null);
    setIsOpen(true);
  };

  // Open Edit Modal
  const openEdit = (r: PurchaseRequest) => {
    if (r.status === "Approved") return;
    setProductId(r.productId);
    setWarehouseId(r.warehouseId);
    setSupplierId(r.supplierId);
    setQuantity(r.quantity);
    setEditing(r);
    setIsOpen(true);
  };

  // Save Add/Edit
  const save = () => {
    if (productId === "" || warehouseId === "" || supplierId === "" || quantity <= 0) return;

    let updatedRequests: PurchaseRequest[];
    if (editing) {
      updatedRequests = (requests || []).map((r) =>
        r.id === editing.id ? { ...r, productId, warehouseId, supplierId, quantity } : r
      );
    } else {
      updatedRequests = [
        ...(requests || []),
        { id: Date.now(), productId, warehouseId, supplierId, quantity, status: "Pending" },
      ];
    }

    setRequests(updatedRequests);
    setData("purchaseRequests", updatedRequests);
    setIsOpen(false);
  };

  // Approve request
  const approveRequest = (r: PurchaseRequest) => {
    // Update Stock
    const existingStock = (stock || []).find(
      (s) => s.productId === r.productId && s.warehouseId === r.warehouseId
    );

    let updatedStock: Stock[];
    if (existingStock) {
      updatedStock = (stock || []).map((s) =>
        s === existingStock ? { ...s, quantity: s.quantity + r.quantity } : s
      );
    } else {
      updatedStock = [...(stock || []), { productId: r.productId, warehouseId: r.warehouseId, quantity: r.quantity }];
    }

    setStock(updatedStock);
    setData("stock", updatedStock);

    // Update request status
    const updatedRequests = (requests || []).map((req) =>
      req.id === r.id ? { ...req, status: "Approved" } : req
    );

    setRequests(updatedRequests);
    setData("purchaseRequests", updatedRequests);
  };

  // Helpers
  const getProductName = (id: number) => products.find((p) => p.id === id)?.name || "-";
  const getWarehouseName = (id: number) => warehouses.find((w) => w.id === id)?.name || "-";
  const getSupplierName = (id: number) => suppliers.find((s) => s.id === id)?.name || "-";

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Purchase Requests</h2>
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Request
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2">Product</th>
            <th className="p-2">Warehouse</th>
            <th className="p-2">Supplier</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Status</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {(requests || []).map((r) => (
            <PurchaseRequestItem
              key={r.id}
              request={r}
              productName={getProductName(r.productId)}
              warehouseName={getWarehouseName(r.warehouseId)}
              supplierName={getSupplierName(r.supplierId)}
              onEdit={openEdit}
              onApprove={approveRequest}
              onDelete={setDeleteRequest}
            />
          ))}
        </tbody>
      </table>

      {/* Add/Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-xl font-bold mb-4">
              {editing ? "Edit Purchase Request" : "Add Purchase Request"}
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

            <select
              className="w-full border p-2 mb-3"
              value={supplierId}
              onChange={(e) => setSupplierId(Number(e.target.value))}
            >
              <option value="">Select Supplier</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              min={1}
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
        isOpen={!!deleteRequest}
        message={`Are you sure you want to delete this purchase request?`}
        onCancel={() => setDeleteRequest(null)}
        onConfirm={() => {
          if (deleteRequest) {
            const updated = (requests || []).filter((x) => x.id !== deleteRequest.id);
            setRequests(updated);
            setData("purchaseRequests", updated);
            setDeleteRequest(null);
          }
        }}
      />
    </div>
  );
}
