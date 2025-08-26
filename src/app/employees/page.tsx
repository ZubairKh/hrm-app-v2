import Link from "next/link";
import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";
import { redirect } from "next/navigation";

export default async function EmployeesPage() {
  const viewer = await getSessionUser();
  if (!viewer) {
    redirect("/login");
  }
  const users = await prisma.user.findMany({
    include: { profile: true },
    orderBy: { id: "asc" },
  });
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Employees</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {users.map((u) => (
          <Link
            key={u.id}
            href={`/employees/${u.id}`}
            className="block border rounded-lg p-4 bg-white hover:shadow"
          >
            <div className="font-medium">
              {u.name} <span className="text-xs text-gray-500">({u.role})</span>
            </div>
            <div className="text-sm text-gray-600">
              {u.profile?.title ?? "—"}
            </div>
            <div className="text-xs text-gray-500">
              {u.profile?.department ?? "—"}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
