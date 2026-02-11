"use client";

import React from "react";

type Props = {
  request: {
    id: number;
    productId: number;
    warehouseId: number;
    supplierId: number;
    quantity: number;
    status: "Pending" | "Approved";
  };
  productName: string;
  warehouseName: string;
  supplierName: string;
  onEdit: (r: any) => void;
  onApprove: (r: any) => void;
  onDelete: (r: any) => void;
};

export default function PurchaseRequestItem({
  request,
  productName,
  warehouseName,
  supplierName,
  onEdit,
  onApprove,
  onDelete,
}: Props) {
  return (
    <tr className="border-b">
      <td className="p-2">{productName}</td>
      <td className="p-2">{warehouseName}</td>
      <td className="p-2">{supplierName}</td>
      <td className="p-2">{request.quantity}</td>
      <td className="p-2">
        {request.status === "Approved" ? (
          <span className="text-green-600 font-bold">✅ Approved</span>
        ) : (
          <span className="text-yellow-600 font-bold">Pending</span>
        )}
      </td>
      <td className="p-2 text-right space-x-2">
        {request.status === "Pending" && (
          <>
            <button
              onClick={() => onEdit(request)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onApprove(request)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>
          </>
        )}
        <button
          onClick={() => onDelete(request)}
          className="bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
