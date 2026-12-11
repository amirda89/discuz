"use client";

import { Post, Topic } from "@/app/api/utils";
import { UploadButton } from "@/lib/uploadthing";
import { Button } from "@base-ui/react";
import { useAuth } from "@clerk/nextjs";
import MDEditor from "@uiw/react-md-editor";
import axios from "axios";
import { Bold, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import TextareaAutosize from "react-textarea-autosize";

export default function Page() {
  const [topic, setTopic] = useState<Topic>();
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [youtubeId, setYoutubeId] = useState<string | null>("");
  const [activeDeleteId, setActiveDeleteId] = useState<string | null>("");
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);
  const longPressTriggered = useRef(false);
  const [editorEnabled, setEditorEnabled] = useState(false);

  const params = useParams();
  const { topicId } = params;
  const { getToken, userId } = useAuth();

  function getTopic() {
    axios.get(`/api/topics/${topicId}`).then(({ data }) => {
      setTopic(data);
    });
  }

  function getPosts() {
    axios.get(`/api/posts?topicId=${topicId}`).then(({ data }) => {
      setPosts(data);
    });
  }

  function deleteMessage(postId: string | null) {
    axios.delete(`/api/posts/${postId}`).then(() => getPosts());
  }

  function updateMessage(postId: string, newMessage: string) {
    axios.put(`/api/posts/${postId}`, newMessage);
  }

  function extractYoutubeId(text: String): string | null {
    const regex =
      /(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = text.match(regex);
    return match ? match[1] : null;
  }

  function handleTouchStart(postId: string) {
    longPressTriggered.current = false;

    longPressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      setActiveDeleteId((current) => (current === postId ? null : postId));
    }, 500);
  }

  function handleTouchEnd() {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }

  async function sendMessage() {
    if (!message.trim() && !image) return;

    setLoading(true);

    try {
      const token = await getToken();

      await axios.post(
        "/api/posts",
        { topicId, message, image, youtubeId },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      // Clear composer after successful sending
      setMessage("");
      setImage("");

      getPosts();
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTopic();
    getPosts();
  }, []);

  useEffect(() => {
    const youtubeId = extractYoutubeId(message);
    setYoutubeId(youtubeId);
  }, [message]);

  if (!topic) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading conversation...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-slate-100 p-0 sm:p-3 md:p-5">
      <div className="mx-auto flex h-[100dvh] max-w-5xl flex-col overflow-hidden bg-white shadow-sm sm:h-[calc(100dvh-24px)] sm:rounded-2xl sm:border sm:border-slate-200 md:h-[calc(100dvh-40px)]">
        {/* HEADER */}
        <header className="z-10 flex shrink-0 items-center gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 10h8m-8 4h5m-9 6 1.8-4.5A8 8 0 1 1 19 17.5L21 20H4Z"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
              {topic.title}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">Group conversation</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 sm:px-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-semibold text-emerald-700 sm:text-xs">
              Discussion
            </span>
          </div>
        </header>

        {/* CHAT MESSAGES */}
        <section className="flex-1 overflow-y-auto bg-[#f5f7fb] px-3 py-5 sm:px-6 sm:py-6">
          <div className="mb-6 flex justify-center">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[10px] font-medium text-slate-400 shadow-sm sm:text-xs">
              Welcome to the conversation
            </span>
          </div>

          {posts.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center px-4 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-500">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 10h8m-8 4h5m-9 6 1.8-4.5A8 8 0 1 1 19 17.5L21 20H4Z"
                  />
                </svg>
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                No messages yet
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                Start the conversation! Send your first message or share an
                image.
              </p>
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
              {posts.map((post: Post) => {
                // Change clerkId if your database uses a different
                // property to store the Clerk user ID.
                const isMine = post.user.id === userId;

                return (
                  <div
                    key={post._id}
                    className={`flex w-full items-end gap-2 sm:gap-3 ${
                      isMine ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* OTHER USER AVATAR */}
                    {!isMine && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 sm:h-9 sm:w-9">
                        {post.user.displayName?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                    )}

                    {/* MESSAGE CONTENT */}
                    <div
                      className={`group relative flex min-w-0 max-w-[82%] flex-col sm:max-w-[70%] ${
                        isMine ? "items-end" : "items-start"
                      }`}
                    >
                      {/* USER NAME */}
                      {!isMine && (
                        <span className="mb-1.5 ml-1 text-[11px] font-semibold text-slate-500 sm:text-xs">
                          {post.user.displayName || "User"}
                        </span>
                      )}

                      {/* MESSAGE BUBBLE */}
                      <div
                        onTouchStart={() => {
                          if (isMine) handleTouchStart(post._id);
                        }}
                        onTouchEnd={handleTouchEnd}
                        onTouchMove={handleTouchEnd}
                        onContextMenu={(e) => {
                          if (isMine) e.preventDefault();
                        }}
                        onMouseEnter={() => {
                          if (isMine) setActiveDeleteId(post._id);
                        }}
                        onMouseLeave={() => {
                          if (isMine) setActiveDeleteId(null);
                        }}
                        className={`min-w-0 w-full overflow-hidden rounded-2xl px-3.5 py-2.5 shadow-sm transition-shadow duration-200 sm:px-4 sm:py-3 ${
                          isMine
                            ? "rounded-br-sm bg-indigo-600 text-white"
                            : "rounded-bl-sm border border-slate-100 bg-white text-slate-800"
                        }`}
                      >
                        {post.message && (
                          <div
                            className={`whitespace-pre-wrap break-words text-sm leading-6 ${
                              isMine ? "text-white" : "text-slate-800"
                            } prose`}
                          >
                            <Markdown>{post.message}</Markdown>
                          </div>
                        )}

                        {post.image && (
                          <img
                            src={post.image}
                            alt="Shared image"
                            className={`max-h-80 w-full rounded-xl object-cover ${
                              post.message ? "mt-2" : ""
                            }`}
                          />
                        )}

                        {post.youtubeId && (
                          <iframe
                            width={560}
                            height={315}
                            src={`https://www.youtube.com/embed/${post.youtubeId}`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          ></iframe>
                        )}
                      </div>
                      <div className="group relative">
                        {/* DELETE ACTION */}
                        {isMine && (
                          <div
                            className="
        absolute right-0 top-0 z-20
        translate-y-2 opacity-0 pointer-events-none
        transition-all duration-300 ease-out
        group-hover:translate-y-0
        group-hover:opacity-100
        group-hover:pointer-events-auto
      "
                          >
                            <button
                              type="button"
                              aria-label="Delete message"
                              className="
          flex items-center gap-2 rounded-full
          border border-red-100 bg-white
          px-4 py-2 text-xs font-semibold text-red-500
          shadow-md transition-all duration-200
          hover:scale-105 hover:border-red-200
          hover:bg-red-50 hover:shadow-lg
        "
                              onClick={() => deleteMessage(post._id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}

                        {/* YOUR MESSAGE CONTENT HERE */}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* MESSAGE COMPOSER */}
        <footer className="shrink-0 border-t border-slate-100 bg-white px-3 py-3 sm:px-6 sm:py-4">
          {/* IMAGE PREVIEW */}
          {image && (
            <div className="mb-3 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-2.5">
              <img
                src={image}
                alt="Image preview"
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-indigo-900">
                  Image attached
                </p>
                <p className="mt-0.5 text-xs text-indigo-500">Ready to share</p>
              </div>

              <button
                type="button"
                onClick={() => setImage("")}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-red-500"
                aria-label="Remove image"
              >
                ✕
              </button>
            </div>
          )}

          {/* INPUT AREA */}
          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-indigo-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50">
            {/* COMPOSER TOOLBAR */}
            <div className="mb-2 flex items-center justify-between px-1">
              {/* LEFT ACTIONS */}
              <div className="flex items-center gap-2">
                {/* IMAGE UPLOAD */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center">
                  <UploadButton
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      const imageUrl = res[0].ufsUrl;
                      setImage(imageUrl);
                    }}
                    onUploadError={(err) => alert(err.message)}
                    appearance={{
                      button:
                        "h-9 w-9 min-w-9 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 text-xs transition",
                      allowedContent: "hidden",
                    }}
                    content={{
                      button: "📎",
                    }}
                  />
                </div>

                {/* FORMAT TOGGLE */}
                <button
                  type="button"
                  onClick={() => setEditorEnabled((prev) => !prev)}
                  aria-pressed={editorEnabled}
                  className={`flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all duration-200 ${
                    editorEnabled
                      ? "border-indigo-200 bg-indigo-100 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-500 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  <Bold size={15} />
                </button>
              </div>

              {/* EDITOR STATUS */}
              {editorEnabled && (
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-indigo-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  Markdown enabled
                </span>
              )}
            </div>

            {/* MESSAGE INPUT */}
            <div className="flex items-end gap-2">
              {editorEnabled ? (
                /* MARKDOWN EDITOR */
                <div
                  data-color-mode="light"
                  className="min-w-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <MDEditor
                    value={message}
                    onChange={(value) => setMessage(value || "")}
                    preview="edit"
                    height={140}
                    visibleDragbar={false}
                    textareaProps={{
                      placeholder: "Write a message...",
                      spellCheck: true,
                    }}
                  />
                </div>
              ) : (
                /* NORMAL TEXTAREA */
                <TextareaAutosize
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();

                      if (!loading && (message.trim() || image)) {
                        sendMessage();
                      }
                    }
                  }}
                  disabled={loading}
                  placeholder="Write a message..."
                  rows={1}
                  className="max-h-32 min-h-10 min-w-0 flex-1 resize-none bg-transparent px-2 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-50"
                />
              )}

              {/* SEND BUTTON */}
              <Button
                onClick={sendMessage}
                disabled={loading || (!message.trim() && !image)}
                className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
              >
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    <span className="hidden sm:inline">Send</span>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 14-7-5 14-2-6-7-1Z"
                      />
                    </svg>
                  </>
                )}
              </Button>
            </div>
          </div>

          <p className="mt-2 text-center text-[10px] text-slate-400 sm:text-[11px]">
            Press Enter to send · Shift + Enter for new line
          </p>
        </footer>
      </div>
    </main>
  );
}
