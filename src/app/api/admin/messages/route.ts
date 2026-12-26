import { NextResponse, type NextRequest } from "next/server";
import {
  deleteContactMessage,
  getContactMessages,
  markMessageRead,
} from "@/lib/data";

export async function GET() {
  return NextResponse.json(await getContactMessages());
}

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const id = Number(body.id);
  const isRead = Boolean(body.isRead);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }
  await markMessageRead(id, isRead);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }
  await deleteContactMessage(id);
  return NextResponse.json({ ok: true });
}
