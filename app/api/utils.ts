import clientPromise from "@/lib/mongodb";

export interface Topic {
  _id: string;
  title: string;
  [key: string]: any;
}

export interface Post {
  _id: string;
  topicId: string;
  [key: string]: any;
}

export async function getDB() {
  const client = await clientPromise;
  const db = client.db("development");
  return db;
}
