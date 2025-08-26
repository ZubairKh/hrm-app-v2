import "@/styles/globals.css";
import Link from "next/link";
import { getSessionUser } from "@/src/lib/auth";

export const metadata = { title: "NEWWORK HRM" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
            <Link href="/employees" className="font-semibold">NEWWORK HRM</Link>
            <nav className="flex items-center gap-4">
              {user ? (
                <form action="/api/auth/logout" method="post">
                  <span className="text-sm text-gray-600 mr-3">{user.name} · {user.role}</span>
                  <button className="px-3 py-1 rounded bg-gray-900 text-white text-sm">Logout</button>
                </form>
              ) : (
                <Link className="px-3 py-1 rounded bg-gray-900 text-white text-sm" href="/login">Login</Link>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl p-4">{children}</main>
      </body>
    </html>
  );
}
