import { NextRequest } from "next/server";
import { getDB, Post } from "../../utils";

export async function DELETE(
  _req: NextRequest,
  ctx: RouteContext<"/api/posts/[id]">,
) {
  const { id } = await ctx.params;
  const db = await getDB();
  const post = await db.collection<Post>("posts").deleteOne({ _id: id });
  return Response.json(post);
}

export async function PUT(
  _req: NextRequest,
  ctx: RouteContext<"/api/posts/[id]">,
) {
  const { id } = await ctx.params;
  const { newMessage } = await _req.json();
  const db = await getDB();
  const post = await db
    .collection<Post>("posts")
    .updateOne({ _id: id }, { $set: { message: newMessage } });
  return Response.json(post);
}
