"use client";

import { useEffect, useState } from "react";
import { getData } from "@/lib/storage";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Product = { id: number; name: string; categoryId: number };
type Warehouse = { id: number; name: string };
type Stock = { productId: number; warehouseId: number; quantity: number };

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [stock, setStock] = useState<Stock[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    setProducts(getData("products"));
    setWarehouses(getData("warehouses"));
    setStock(getData("stock"));
  }, []);

  const totalQuantity = stock.reduce((acc, s) => acc + s.quantity, 0);

  // Filtered + Pagination
  const filteredStock = stock.filter((s) => {
    const product = products.find((p) => p.id === s.productId);
    return product?.name.toLowerCase().includes(search.toLowerCase());
  });

  const totalPages = Math.ceil(filteredStock.length / itemsPerPage);
  const paginatedStock = filteredStock.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Chart data: Total quantity per warehouse
  const chartData = warehouses.map((w) => {
    const quantity = stock
      .filter((s) => s.warehouseId === w.id)
      .reduce((acc, s) => acc + s.quantity, 0);
    return { name: w.name, quantity };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-blue-600 text-white p-4 rounded shadow">
          <h3 className="text-xl font-bold">{products.length}</h3>
          <p>Products</p>
        </div>
        <div className="bg-green-600 text-white p-4 rounded shadow">
          <h3 className="text-xl font-bold">{warehouses.length}</h3>
          <p>Warehouses</p>
        </div>
        <div className="bg-red-600 text-white p-4 rounded shadow">
          <h3 className="text-xl font-bold">{totalQuantity}</h3>
          <p>Total Stock</p>
        </div>
      </div>

      {/* Chart */}
      <div>
        <h2 className="text-2xl font-bold mb-2">Stock per Warehouse</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Search */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold mb-2">Stock Details</h2>
        <input
          type="text"
          placeholder="Search product..."
          className="border p-2 rounded"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // reset page
          }}
        />
      </div>

      {/* Stock Table */}
      <table className="w-full border bg-white">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2">Product</th>
            <th className="p-2">Warehouse</th>
            <th className="p-2">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {paginatedStock.map((s, i) => {
            const product = products.find((p) => p.id === s.productId);
            const warehouse = warehouses.find((w) => w.id === s.warehouseId);
            return (
              <tr key={i} className="border-b">
                <td className="p-2">{product?.name || "-"}</td>
                <td className="p-2">{warehouse?.name || "-"}</td>
                <td className="p-2">{s.quantity}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded ${
                currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
