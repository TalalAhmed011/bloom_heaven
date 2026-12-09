import { cookies } from "next/headers";
import { getSettings } from "./cms";

const COOKIE = "bh_admin";

export async function isAdmin() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const settings = await getSettings();
  return token === hash(settings.adminPassword);
}

export function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return `bh_${h.toString(16)}`;
}

export { COOKIE as ADMIN_COOKIE };
