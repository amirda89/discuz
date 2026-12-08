"use client";

import { Topic } from "@/app/api/utils";
import { UploadButton } from "@/lib/uploadthing";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const [topic, setTopic] = useState<Topic>();
  const [imageUrl, setImageUrl] = useState<string>();
  const params = useParams();
  const { topicId } = params;

  function getTopic() {
    axios.get(`/api/topics/${topicId}`).then(({ data }) => setTopic(data));
  }

  useEffect(() => {
    getTopic();
  }, []);

  if (!topic)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          <p className="text-sm text-gray-500">Loading topic...</p>
        </div>
      </div>
    );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">Topic</p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            {topic.title}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Upload an image for this topic.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-gray-900">Topic Image</h2>
            <p className="mt-1 text-sm text-gray-500">
              Choose an image to upload and preview it here.
            </p>
          </div>

          {imageUrl ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <img
                  src={imageUrl}
                  alt="Uploaded topic"
                  className="max-h-[400px] w-full object-contain"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-green-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Image uploaded successfully
              </div>

              <UploadButton
                endpoint="imageUploader"
                onClientUploadComplete={(res) => {
                  const imageUrl = res[0].ufsUrl;
                  console.log(imageUrl);
                  setImageUrl(imageUrl);
                }}
                onUploadError={(err) => alert(err.message)}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center transition hover:border-blue-400 hover:bg-blue-50/30">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-7 w-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-4.5-6L12 6m0 0L7.5 10.5M12 6v12"
                  />
                </svg>
              </div>

              <h3 className="text-base font-semibold text-gray-900">
                Upload your image
              </h3>

              <p className="mt-2 mb-6 max-w-xs text-sm text-gray-500">
                Select an image from your device to upload.
              </p>

              <UploadButton
                endpoint="imageUploader"
                onClientUploadComplete={(res) => {
                  const imageUrl = res[0].ufsUrl;
                  console.log(imageUrl);
                  setImageUrl(imageUrl);
                }}
                onUploadError={(err) => alert(err.message)}
              />

              <p className="mt-4 text-xs text-gray-400">
                Supported image formats
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
