import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";
import { canSeeAll, canEditAll, NON_SENSITIVE_KEYS } from "@/src/lib/rbac";
import { UpdateProfileSchema } from "@/src/lib/validators";

export async function GET(_req: Request, { params }: { params: { id: string }}) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(params.id);
  const user = await prisma.user.findUnique({ where: { id }, include: { profile: true } });
  if (!user || !user.profile) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const seeAll = canSeeAll(viewer, user.id);
  const profile: any = { ...user.profile };

  if (!seeAll) {
    for (const key of Object.keys(profile)) {
      if (!NON_SENSITIVE_KEYS.includes(key as any) && !["id","employeeId"].includes(key)) {
        delete profile[key];
      }
    }
  }
  return NextResponse.json({ user: { id: user.id, name: user.name, role: user.role }, profile, canEdit: canEditAll(viewer, user.id) });
}

export async function PUT(req: Request, { params }: { params: { id: string }}) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(params.id);
  const owner = await prisma.user.findUnique({ where: { id } });
  if (!owner) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!canEditAll(viewer, owner.id)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const parsed = UpdateProfileSchema.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { dob, ...rest } = parsed.data as any;
  const profile = await prisma.employeeProfile.upsert({
    where: { employeeId: owner.id },
    update: { ...rest, dob: dob ? new Date(dob) : null },
    create: { employeeId: owner.id, ...rest, dob: dob ? new Date(dob) : null },
  });
  return NextResponse.json({ ok: true, profile });
}
