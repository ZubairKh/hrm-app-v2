import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "./db";

const COOKIE = "session";
const SECRET = process.env.AUTH_SECRET || "dev-super-secret";

type Token = { userId: number };

export async function createSession(userId: number) {
  const token = jwt.sign({ userId } as Token, SECRET, { expiresIn: "7d" });
  (await cookies()).set({ name: COOKIE, value: token, httpOnly: true, path: "/" });
}

export async function destroySession() {
  (await cookies()).set({ name: COOKIE, value: "", maxAge: 0, path: "/" });
}

export async function getSessionUser() {
  const cookie = (await cookies()).get(COOKIE)?.value;
  if (!cookie) return null;
  try {
    const decoded = jwt.verify(cookie, SECRET) as Token;
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    return user;
  } catch {
    return null;
  }
}
