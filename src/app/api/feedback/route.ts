import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";
import { FeedbackSchema } from "@/src/lib/validators";
import { simplePolish } from "@/src/lib/polish";

async function tryHuggingFaceSummarize(text: string): Promise<string | null> {
  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (!token) return null;
  try {
    const resp = await fetch("https://api-inference.huggingface.co/models/facebook/bart-large-cnn", {
      method: "POST",
      headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: text })
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    // HF summarization returns [{ summary_text: "..." }]
    const out = Array.isArray(data) ? (data[0]?.summary_text ?? null) : (data?.summary_text ?? null);
    return out;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const employeeId = Number(searchParams.get("employeeId"));
  const items = await prisma.feedback.findMany({
    where: { employeeId },
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(items.map(i => ({
    id: i.id,
    content: i.content,
    polished: i.polished,
    createdAt: i.createdAt,
    author: { id: i.author.id, name: i.author.name }
  })));
}

export async function POST(req: Request) {
  const viewer = await getSessionUser();
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = FeedbackSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { employeeId, content, polish } = parsed.data as any;
  if (viewer.id === employeeId) return NextResponse.json({ error: "Cannot leave feedback for yourself" }, { status: 400 });

  let polished: string | null = null;
  if (polish) {
    // Try HF summarization first (works on free tier), then fallback
    const hf = await tryHuggingFaceSummarize(content);
    polished = hf ?? simplePolish(content);
  }

  const saved = await prisma.feedback.create({
    data: { employeeId, authorId: viewer.id, content, polished }
  });
  return NextResponse.json({ ok: true, id: saved.id });
}
