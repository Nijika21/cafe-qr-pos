"use client";

import { useEffect, useState } from "react";
import { db, ensureSeeded, type MenuItem } from "@/lib/db";

export default function TableOrderPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [tableNumber, setTableNumber] = useState("Table 4");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    void ensureSeeded().then(() => db.menuItems.toArray().then(setMenu));
  }, []);

  async function placeOrder(item: MenuItem) {
    await db.orders.add({
      id: crypto.randomUUID(),
      tableNumber,
      status: "queued",
      items: [{ menuItemId: item.id, name: item.name, qty: 1, price: item.price }],
      total: item.price,
      createdAt: Date.now(),
    });
    setNotice(`Sent ${item.name} for ${tableNumber} to kitchen.`);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Table QR Menu</h1>
        <input
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          className="rounded border border-stone-300 bg-white px-3 py-1.5 text-sm"
          aria-label="Table number"
        />
      </div>
      {notice && <p className="rounded bg-emerald-50 px-4 py-2 text-sm text-emerald-800">{notice}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {menu.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg border border-stone-200 bg-white p-4">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-stone-500">Rp {item.price.toLocaleString("id-ID")}</p>
            </div>
            <button
              onClick={() => void placeOrder(item)}
              className="rounded bg-stone-900 px-3 py-1.5 text-sm text-white hover:bg-stone-700"
            >
              Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
