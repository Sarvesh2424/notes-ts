import { notesTable } from "@/lib/db/schema";
import { db } from "@/lib/dbConnect";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PUT(request: Request) {
  try {
    const { id, content } = await request.json();
    await db
      .update(notesTable)
      .set({
        content: content,
      })
      .where(eq(notesTable.id, id));
    return NextResponse.json(
      {
        message: "Edited note successfully",
        status: 200,
      },
      {
        status: 200,
      },
    );
  } catch (err) {
    return NextResponse.json(
      { message: "Failed to edit note" },
      { status: 400 },
    );
  }
}
