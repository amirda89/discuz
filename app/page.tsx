"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Topic } from "./api/utils";

export function NewTopic({ onAdd }: { onAdd: () => void }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const { user } = useUser();
  const { getToken } = useAuth();

  async function saveTopic() {
    setLoading(true);
    const token = await getToken();

    axios
      .post(
        "/api/topics",
        {
          title,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      .then((res) => {
        setLoading(false);
        setOpenDialog(false);
        console.log(res);
        onAdd();
        setTitle("");
      });
  }

  return (
    <>
      <Button
        onClick={() => setOpenDialog(true)}
        className="h-11 rounded-xl px-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <span className="mr-2 text-lg">+</span>
        New Topic
      </Button>

      <Dialog open={openDialog}>
        <form>
          <DialogContent className="rounded-2xl border-0 p-6 shadow-2xl sm:max-w-md">
            <DialogHeader className="space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl text-primary">
                ✨
              </div>
              <DialogTitle className="text-xl font-bold tracking-tight">
                Create a new topic
              </DialogTitle>
              <p className="text-sm text-muted-foreground">
                Give your topic a name to get started.
              </p>
            </DialogHeader>

            <FieldGroup className="py-3">
              <Field>
                <Label htmlFor="topic" className="font-medium">
                  Topic name
                </Label>
                <Input
                  id="topic"
                  placeholder="e.g. Web Development"
                  className="h-11 rounded-xl"
                  value={title}
                  disabled={loading}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Field>
            </FieldGroup>

            <DialogFooter className="gap-2 sm:gap-2">
              <DialogClose
                render={
                  <Button
                    variant="outline"
                    className="rounded-xl"
                    disabled={loading}
                    onClick={() => setOpenDialog(false)}
                  >
                    Cancel
                  </Button>
                }
              />
              <Button
                type="submit"
                className="rounded-xl px-6"
                disabled={loading}
                onClick={saveTopic}
              >
                {loading ? "Creating..." : "Create topic"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}

export default function Home() {
  const [topics, setTopics] = useState([]);

  function getTopics() {
    axios.get("/api/topics").then((res) => setTopics(res.data));
  }

  useEffect(() => {
    getTopics();
  }, []);

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Workspace
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your Topics
            </h1>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Organize your ideas, explore different subjects, and keep
              everything in one place.
            </p>
          </div>

          <NewTopic onAdd={getTopics} />
        </div>

        {/* Topic count */}
        <div className="mb-5 flex items-center justify-between border-b pb-4">
          <h2 className="text-sm font-semibold">All topics</h2>
          <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border">
            {topics.length} topics
          </span>
        </div>

        {/* Topics */}
        {topics.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic: Topic) => (
              <Link
                href={`/topics/${topic._id}`}
                key={topic._id}
                className="group relative rounded-2xl border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    #
                  </div>
                  <span className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary">
                    →
                  </span>
                </div>

                <h3 className="mb-2 line-clamp-2 font-semibold tracking-tight">
                  {topic.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted font-semibold uppercase">
                    {topic.user.displayName?.charAt(0) || "U"}
                  </div>
                  <span>{topic.user.displayName}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-card px-6 py-20 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
              📚
            </div>
            <h3 className="mb-2 text-lg font-semibold">No topics yet</h3>
            <p className="mb-6 max-w-sm text-sm leading-6 text-muted-foreground">
              Your workspace is waiting. Create your first topic and start
              organizing your ideas.
            </p>
            <NewTopic onAdd={getTopics} />
          </div>
        )}
      </div>
    </main>
  );
}
