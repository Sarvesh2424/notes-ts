import { notesTable } from "@/lib/db/schema";
import { db } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  const notes = await db.select().from(notesTable);

  return NextResponse.json(notes);
}
