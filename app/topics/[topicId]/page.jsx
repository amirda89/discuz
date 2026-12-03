"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const [topic, setTopic] = useState("");
  const params = useParams();
  const { topicId } = params;

  function getTopic() {
    axios.get(`/api/topics/${topicId}`).then((res) => setTopic(res.data));
  }

  useEffect(() => {
    getTopic();
  }, []);

  return <div>{topic.title}</div>;
}
