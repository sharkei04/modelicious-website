import { NextResponse } from "next/server";
import {
  ADMIN_PASSWORD,
  COOKIE_NAME,
  createAdminToken,
  isAdminAuthenticated,
} from "@/lib/admin-auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const password = String(body.password || "");

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Password admin salah" }, { status: 401 });
    }

    const token = createAdminToken();
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Gagal login" }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
