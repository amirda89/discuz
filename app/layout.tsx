import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discuz - Social Chatting Platform",
  description: "Chatting Platform which is created and developed by AMIRDA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
