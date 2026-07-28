import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const incomingHeaders = await headers();
  const host =
    incomingHeaders.get("x-forwarded-host") ?? incomingHeaders.get("host");
  const protocol =
    incomingHeaders.get("x-forwarded-proto") ??
    (host?.includes("localhost") ? "http" : "https");
  const metadataBase = host
    ? new URL(`${protocol}://${host}`)
    : new URL("https://neuroweave.openai.site");

  return {
    metadataBase,
    title: "NeuroWeave｜开源脑科学基础模型",
    description:
      "连接 EEG、fMRI、ECoG 与 MEG 的开放权重脑科学基础模型，让神经信号、实验范式与语言知识共享同一个表征空间。",
    openGraph: {
      title: "NeuroWeave｜让机器读懂大脑的共同语言",
      description: "一个模型，连接多种神经信号、实验范式与语言知识。",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
      locale: "zh_CN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "NeuroWeave｜开源脑科学基础模型",
      description: "一个模型，连接多种神经信号、实验范式与语言知识。",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
