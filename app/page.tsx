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
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Topic } from "./api/utils";

export function NewTopic({ onAdd }: { onAdd: () => void }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const { user } = useUser();

  function saveTopic() {
    setLoading(true);
    axios
      .post("/api/topics", {
        title,
        user: {
          userId: user?.id,
          displayName: user?.firstName,
        },
      })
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
      <Button variant="outline" onClick={() => setOpenDialog(true)}>
        Open Dialog
      </Button>
      <Dialog open={openDialog}>
        <form>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Edit topic</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <Label htmlFor="topic">Topic</Label>
                <Input
                  id="topic"
                  value={title}
                  disabled={loading}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose
                render={
                  <Button
                    variant="outline"
                    disabled={loading}
                    onClick={() => setOpenDialog(false)}
                  >
                    Cancel
                  </Button>
                }
              />
              <Button type="submit" disabled={loading} onClick={saveTopic}>
                Save topic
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
    <>
      <NewTopic onAdd={getTopics} />
      {topics.map((topic: Topic) => (
        <div className="border-1 p-3 m-1" key={topic._id}>
          <Link href={`/topics/${topic._id}`}>{topic.title}</Link>
          <div className="text-sm text-gray-700">{topic.user.displayName}</div>
        </div>
      ))}
    </>
  );
}
