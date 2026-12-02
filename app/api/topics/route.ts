import { nanoid } from "nanoid";
import { NextRequest } from "next/server";
import { getDB, Topic } from "../utils";

export async function GET() {
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").find({}).toArray();
  return Response.json(topics);
}

export async function POST(request: NextRequest) {
  const { title, userId } = await request.json();
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").insertOne({
    _id: nanoid(4),
    title,
    userId,
  });
  return new Response(null, { status: 204 });
}
