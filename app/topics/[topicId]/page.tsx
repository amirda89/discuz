"use client";

import { Topic } from "@/app/api/utils";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const [topic, setTopic] = useState<Topic>();
  const params = useParams();
  const { topicId } = params;

  function getTopic() {
    axios.get(`/api/topics/${topicId}`).then(({ data }) => setTopic(data));
  }

  useEffect(() => {
    getTopic();
  }, []);

  if (!topic) return <div>Loading</div>;

  return <div>{topic.title}</div>;
}
