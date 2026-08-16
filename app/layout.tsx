import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);

  return {
    metadataBase: baseUrl,
    title: "dawn.CC.FM — R&B Only",
    description: "只播放 R&B 的深夜音乐空间。Neo Soul、Alternative R&B、中文 R&B 与经典慢歌。",
    openGraph: {
      title: "dawn.CC.FM — R&B Only",
      description: "午夜之后，灵魂开始发声。",
      type: "website",
      images: [{ url: new URL("/og.png", baseUrl).toString(), width: 1536, height: 1024, alt: "dawn.CC.FM R&B Only" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "dawn.CC.FM — R&B Only",
      description: "午夜之后，灵魂开始发声。",
      images: [new URL("/og.png", baseUrl).toString()],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
