import { auth, currentUser } from "@clerk/nextjs/server";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";
import { getDB, Topic } from "../utils";

export async function GET() {
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").find({}).toArray();
  return Response.json(topics);
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json(
      {
        error: "Unauthorized",
      },
      {
        status: 401,
      },
    );
  }

  const clerkUser = await currentUser();
  const { title } = await request.json();
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").insertOne({
    _id: nanoid(4),
    title,
    user: {
      id: userId,
      displayName: clerkUser?.firstName,
    },
  });
  return new Response(null, { status: 204 });
}
