import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { createSession } from "@/src/lib/auth";

export async function POST(req: Request) {
  let userId: number | undefined;
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    const b = await req.json();
    userId = Number(b.userId);
  } else {
    const fd = await req.formData();
    const v = fd.get("userId");
    userId = v ? Number(v) : undefined;
  }
  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { id: Number(userId) } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  await createSession(user.id);
  return NextResponse.redirect(new URL("/employees", req.url));
}
