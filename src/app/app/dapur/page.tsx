"use client";

import { useEffect, useState } from "react";
import { db, type TableOrder } from "@/lib/db";

export default function KitchenPage() {
  const [orders, setOrders] = useState<TableOrder[]>([]);

  const load = () => db.orders.where("status").anyOf(["queued", "preparing"]).toArray().then(setOrders);

  useEffect(() => {
    void load();
  }, []);

  async function advance(order: TableOrder) {
    const next = order.status === "queued" ? "preparing" : "ready";
    await db.orders.update(order.id, { status: next });
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Kitchen Display</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-stone-500">No active tickets. Place an order from /m to test.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {orders.map((order) => (
            <div key={order.id} className="rounded-lg border border-stone-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{order.tableNumber}</span>
                <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">{order.status}</span>
              </div>
              <ul className="text-sm text-stone-700">
                {order.items.map((item, idx) => (
                  <li key={idx}>{item.qty}x {item.name}</li>
                ))}
              </ul>
              <button
                onClick={() => void advance(order)}
                className="w-full rounded bg-stone-900 px-3 py-1.5 text-sm text-white"
              >
                {order.status === "queued" ? "Start preparing" : "Mark ready"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
