import clientPromise from "@/lib/mongodb";

export interface Topic {
  _id: string;
  title: string;
  userId: string;
}

export async function getDB() {
  const client = await clientPromise;
  const db = client.db("development");
  return db;
}
