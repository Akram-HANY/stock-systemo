"use client";

import { useEffect, useState } from "react";
import { getData, setData } from "@/lib/storage";

type Product = { id: number; name: string };
type Warehouse = { id: number; name: string };
type Stock = { productId: number; warehouseId: number; quantity: number };

export default function SellerPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [stock, setStock] = useState<Stock[]>([]);

  const [productId, setProductId] = useState<number | "">("");
  const [warehouseId, setWarehouseId] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number>(1);

  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    setProducts(getData("products") || []);
    setWarehouses(getData("warehouses") || []);
    setStock(getData("stock") || []);
  }, []);

  const sellProduct = () => {
    if (productId === "" || warehouseId === "" || quantity <= 0) {
      setMessage("Please select product, warehouse, and enter quantity.");
      return;
    }

    const stockItem = stock.find(
      (s) => s.productId === productId && s.warehouseId === warehouseId
    );

    if (!stockItem || stockItem.quantity < quantity) {
      setMessage("Not enough stock!");
      return;
    }

    // خصم الكمية من المخزون
    const updatedStock = stock.map((s) =>
      s === stockItem ? { ...s, quantity: s.quantity - quantity } : s
    );

    setStock(updatedStock);
    setData("stock", updatedStock);
    setMessage("✅ Sale completed successfully!");

    // إعادة تعيين القيم
    setProductId("");
    setWarehouseId("");
    setQuantity(1);
  };

  const getProductName = (id: number) => products.find((p) => p.id === id)?.name || "-";
  const getWarehouseName = (id: number) => warehouses.find((w) => w.id === id)?.name || "-";

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Sell Product</h2>

      <div className="bg-white p-4 rounded shadow-md w-full max-w-md">
        <div className="mb-3">
          <label className="block mb-1 font-medium">Product</label>
          <select
            className="w-full border p-2"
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
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium">Warehouse</label>
          <select
            className="w-full border p-2"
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
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Quantity</label>
          <input
            type="number"
            min={1}
            className="w-full border p-2"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        <button
          onClick={sellProduct}
          className="bg-green-600 text-white px-4 py-2 rounded w-full"
        >
          Sell
        </button>

        {message && <p className="mt-3 text-center">{message}</p>}
      </div>

      {/* Current Stock Table */}
      <div className="mt-6">
        <h3 className="text-xl font-bold mb-2">Current Stock</h3>
        <table className="w-full bg-white border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Product</th>
              <th className="p-2">Warehouse</th>
              <th className="p-2">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {(stock || []).map((s, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-2">{getProductName(s.productId)}</td>
                <td className="p-2">{getWarehouseName(s.warehouseId)}</td>
                <td className="p-2">{s.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
