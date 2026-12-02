import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cafe QR POS Starter",
  description: "Table QR ordering, kitchen display, and browser cashier starter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight text-stone-900">
              cafe-qr-pos
            </Link>
            <nav className="flex gap-5 text-sm text-stone-600">
              <Link href="/m" className="hover:text-stone-900">Table QR</Link>
              <Link href="/app/dapur" className="hover:text-stone-900">Kitchen</Link>
              <Link href="/app/kasir" className="hover:text-stone-900">Cashier</Link>
              <Link href="/app/admin" className="hover:text-stone-900">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
