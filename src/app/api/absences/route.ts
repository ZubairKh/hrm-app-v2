import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";
import { AbsenceSchema } from "@/src/lib/validators";

export async function GET(req: Request) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const employeeId = Number(searchParams.get("employeeId"));
  const items = await prisma.absenceRequest.findMany({
    where: { employeeId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = AbsenceSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { employeeId, startDate, endDate, kind, reason } = parsed.data as any;
  if (viewer.id !== employeeId) return NextResponse.json({ error: "Can only request for yourself" }, { status: 403 });

  const saved = await prisma.absenceRequest.create({
    data: { employeeId, startDate: new Date(startDate), endDate: new Date(endDate), kind, reason }
  });
  return NextResponse.json({ ok: true, id: saved.id });
}
