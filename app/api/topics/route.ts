import { nanoid } from "nanoid";
import { getDB, Topic } from "../utils";

export async function GET() {
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").find({}).toArray();
  return Response.json(topics);
}

export async function POST() {
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").insertOne({
    _id: nanoid(4),
    title: "TITLE",
  });
  return Response.json(topics);
}
