import Link from "next/link";

const WORKSPACES = [
  { href: "/m", title: "Guest Table QR", desc: "Scan-to-order menu that writes orders directly to IndexedDB." },
  { href: "/app/dapur", title: "Kitchen Display", desc: "Live ticket board for moving items from queued to ready." },
  { href: "/app/kasir", title: "Cashier Desk", desc: "Review open table bills and settle payments." },
  { href: "/app/admin", title: "Owner Admin", desc: "Manage menu items and check daily revenue totals." },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
          Table QR ordering and browser POS starter
        </h1>
        <p className="max-w-2xl text-stone-600">
          Minimal Next.js + Dexie starting point connecting guest table orders, kitchen tickets,
          and cashier settlement in one local browser database.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {WORKSPACES.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border border-stone-200 bg-white p-5 transition hover:border-stone-400"
          >
            <h2 className="font-medium text-stone-900">{item.title}</h2>
            <p className="mt-1 text-sm text-stone-600">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
