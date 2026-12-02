"use client";

import { useEffect, useState } from "react";
import { db, ensureSeeded, type MenuItem, type TableOrder } from "@/lib/db";

export default function AdminPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<TableOrder[]>([]);

  useEffect(() => {
    void ensureSeeded().then(async () => {
      setMenu(await db.menuItems.toArray());
      setOrders(await db.orders.toArray());
    });
  }, []);

  const paidRevenue = orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Owner Overview</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Menu items</p>
          <p className="mt-1 text-2xl font-semibold">{menu.length}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Total orders</p>
          <p className="mt-1 text-2xl font-semibold">{orders.length}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Paid revenue</p>
          <p className="mt-1 text-2xl font-semibold">Rp {paidRevenue.toLocaleString("id-ID")}</p>
        </div>
      </div>
    </div>
  );
}
