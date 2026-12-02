import Dexie, { type EntityTable } from "dexie";

export interface MenuItem {
  id: string;
  name: string;
  category: "coffee" | "food" | "pastry";
  price: number;
  available: boolean;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  qty: number;
  price: number;
}

export interface TableOrder {
  id: string;
  tableNumber: string;
  status: "queued" | "preparing" | "ready" | "paid";
  items: OrderItem[];
  total: number;
  createdAt: number;
}

class CafeDatabase extends Dexie {
  menuItems!: EntityTable<MenuItem, "id">;
  orders!: EntityTable<TableOrder, "id">;

  constructor() {
    super("cafe-qr-pos-starter");
    this.version(1).stores({
      menuItems: "id, category, available",
      orders: "id, tableNumber, status, createdAt",
    });
  }
}

export const db = new CafeDatabase();

export const SAMPLE_MENU: MenuItem[] = [
  { id: "m-1", name: "Iced Palm Sugar Latte", category: "coffee", price: 28000, available: true },
  { id: "m-2", name: "Americano", category: "coffee", price: 22000, available: true },
  { id: "m-3", name: "Chicken Sambal Rice Bowl", category: "food", price: 34000, available: true },
  { id: "m-4", name: "Butter Croissant", category: "pastry", price: 24000, available: true },
];

export async function ensureSeeded(): Promise<void> {
  const count = await db.menuItems.count();
  if (count === 0) {
    await db.menuItems.bulkAdd(SAMPLE_MENU);
  }
}
