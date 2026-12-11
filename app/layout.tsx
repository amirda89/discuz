import { cn } from "@/lib/utils";
import { ClerkProvider, Show, SignIn, UserButton } from "@clerk/nextjs";
import "@uiw/react-markdown-preview/markdown.css";
import "@uiw/react-md-editor/markdown-editor.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Discuz - Social Chatting Platform",
  description: "Chatting Platform which is created and developed by AMIRDA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <Suspense
            fallback={
              <div className="flex h-screen w-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600" />
              </div>
            }
          >
            <Show when="signed-out">
              <div className="flex w-full min-h-screen items-center justify-center p-4">
                <SignIn routing="hash" />
              </div>
            </Show>

            <Show when="signed-in">
              <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-[#f4f4f8]/80 backdrop-blur-md dark:border-gray-800/70 dark:bg-[#0c0c12]/80">
                <div className="mx-auto flex h-14 w-full items-center justify-between px-4">
                  <span className="text-md font-bold text-gray-800 dark:text-gray-300">
                    Discuz
                  </span>
                  <UserButton />
                </div>
              </header>

              <div className="flex-1">{children}</div>
            </Show>
          </Suspense>
        </ClerkProvider>
      </body>
    </html>
  );
}
