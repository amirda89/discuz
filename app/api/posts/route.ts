import { auth, currentUser } from "@clerk/nextjs/server";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";
import { getDB, Post } from "../utils";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const topicId = searchParams.get("topicId");

  const db = await getDB();
  const posts = await db
    .collection("posts")
    .find({ topicId: topicId })
    .toArray();
  return Response.json(posts);
}

export async function POST(request: NextRequest) {
  const { topicId, message, image, youtubeId } = await request.json();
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
  const db = await getDB();
  const posts = await db.collection<Post>("posts").insertOne({
    _id: nanoid(5),
    topicId,
    message,
    image,
    youtubeId,
    user: {
      id: userId,
      displayName: clerkUser?.firstName,
    },
  });
  return new Response(null, { status: 204 });
}
