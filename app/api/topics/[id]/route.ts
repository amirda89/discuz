import { NextRequest } from "next/server";
import { getDB, Topic } from "../../utils";

export async function DELETE(
  _req: NextRequest,
  ctx: RouteContext<"/api/topics/[id]">,
) {
  const { id } = await ctx.params;
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").deleteOne({ _id: id });
  return Response.json(topics);
}

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<"/api/topics/[id]">,
) {
  const { id } = await ctx.params;
  const db = await getDB();
  const topics = await db.collection<Topic>("topics").findOne({ _id: id });
  return Response.json(topics);
}
