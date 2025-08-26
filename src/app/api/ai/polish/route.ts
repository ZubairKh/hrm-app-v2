import { NextResponse } from "next/server";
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
    const out = Array.isArray(data) ? (data[0]?.summary_text ?? null) : (data?.summary_text ?? null);
    return out;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const { text } = await req.json();
  const hf = await tryHuggingFaceSummarize(text);
  return NextResponse.json({ text: hf ?? simplePolish(text) });
}
