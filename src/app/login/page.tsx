import { prisma } from "@/src/lib/db";

export default async function LoginPage() {
  const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold mb-4">Quick Login</h1>
      <p className="text-sm text-gray-600 mb-3">Pick a seeded user to demo role-based access.</p>
      <div className="space-y-2">
        {users.map(u => (
          <form key={u.id} action="/api/auth/login" method="post" className="flex items-center justify-between border rounded p-3 bg-white">
            <div>
              <div className="font-medium">{u.name}</div>
              <div className="text-xs text-gray-500">{u.email} · {u.role}</div>
            </div>
            <input type="hidden" name="userId" value={u.id} />
            <button className="px-3 py-1 rounded bg-gray-900 text-white text-sm">Login</button>
          </form>
        ))}
      </div>
    </div>
  );
}
