import { User } from "@prisma/client";

export const NON_SENSITIVE_KEYS = ["name","title","department","skills","bio"] as const;
export type NonSensitiveKey = typeof NON_SENSITIVE_KEYS[number];

export function canSeeAll(viewer: User | null, ownerId: number) {
  if (!viewer) return false;
  return viewer.role === "MANAGER" || viewer.id === ownerId;
}

export function canEditAll(viewer: User | null, ownerId: number) {
  return canSeeAll(viewer, ownerId);
}

export function canLeaveFeedback(viewer: User | null, ownerId: number) {
  if (!viewer) return false;
  return viewer.id !== ownerId;
}

export function canRequestAbsence(viewer: User | null, ownerId: number) {
  if (!viewer) return false;
  return viewer.id === ownerId && viewer.role === "EMPLOYEE";
}
