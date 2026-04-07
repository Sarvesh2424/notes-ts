import { notesTable } from "@/lib/db/schema";
import { db } from "@/lib/dbConnect";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    await db.delete(notesTable).where(eq(notesTable.id, id));
    return NextResponse.json(
      {
        message: "Deleted note successfully",
        status: 200,
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json(
      { message: "Failed to delete note" },
      { status: 400 },
    );
  }
}
