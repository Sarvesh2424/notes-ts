import { v4 } from "uuid";
import { db } from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { notesTable } from "@/lib/db/schema";

export async function POST(request: Request) {
  try {
    const { title, content } = await request.json();
    const newNote: typeof notesTable.$inferInsert = {
      title,
      content,
    };
    const result = await db.insert(notesTable).values(newNote);
    console.log(result);
    return NextResponse.json(
      {
        message: "Added note successfully",
        status: 201,
      },
      { status: 201 },
    );
  } catch (err) {
    return NextResponse.json(
      { message: "Failed adding note" + err },
      { status: 400 },
    );
  }
}
