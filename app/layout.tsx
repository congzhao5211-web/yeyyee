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
    description: "深海蓝色的 R&B 唱片体验。为安静聆听者精选 Dark R&B、Neo Soul 与午夜人声。",
    openGraph: {
      title: "dawn.CC.FM — R&B Only",
      description: "records cut for the calm listener.",
      type: "website",
      images: [{ url: new URL("/og-v2.png", baseUrl).toString(), width: 1536, height: 1024, alt: "dawn.CC.FM blue vinyl social card" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "dawn.CC.FM — R&B Only",
      description: "records cut for the calm listener.",
      images: [new URL("/og-v2.png", baseUrl).toString()],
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
