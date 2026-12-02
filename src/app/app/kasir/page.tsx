"use client";

import { useEffect, useState } from "react";
import { db, type TableOrder } from "@/lib/db";

export default function CashierPage() {
  const [bills, setBills] = useState<TableOrder[]>([]);

  const load = () => db.orders.where("status").notEqual("paid").toArray().then(setBills);

  useEffect(() => {
    void load();
  }, []);

  async function settle(id: string) {
    await db.orders.update(id, { status: "paid" });
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Cashier Desk</h1>
      {bills.length === 0 ? (
        <p className="text-sm text-stone-500">No open bills.</p>
      ) : (
        <div className="space-y-3">
          {bills.map((bill) => (
            <div key={bill.id} className="flex items-center justify-between rounded-lg border border-stone-200 bg-white p-4">
              <div>
                <p className="font-medium">{bill.tableNumber} — {bill.status}</p>
                <p className="text-sm text-stone-600">Rp {bill.total.toLocaleString("id-ID")}</p>
              </div>
              <button
                onClick={() => void settle(bill.id)}
                className="rounded bg-emerald-700 px-3 py-1.5 text-sm text-white"
              >
                Mark paid
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
