import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";

export async function GET() {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const users = await prisma.user.findMany({
    include: { profile: true },
    orderBy: { id: "asc" }
  });
  const data = users.map(u => ({
    id: u.id,
    name: u.name,
    role: u.role,
    title: u.profile?.title ?? "",
    department: u.profile?.department ?? ""
  }));
  return NextResponse.json(data);
}
