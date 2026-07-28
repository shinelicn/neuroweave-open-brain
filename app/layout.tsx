import type { Metadata } from "next";
import "./globals.css";

export function generateMetadata(): Metadata {
  const metadataBase = new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://neuroweave-open-brain.yishanlicn.chatgpt.site/",
  );
  const socialImage = new URL("og.png", metadataBase).toString();

  return {
    metadataBase,
    title: "NeuroWeave｜开源脑科学基础模型",
    description:
      "连接 EEG、fMRI、ECoG 与 MEG 的开放权重脑科学基础模型，让神经信号、实验范式与语言知识共享同一个表征空间。",
    openGraph: {
      title: "NeuroWeave｜让机器读懂大脑的共同语言",
      description: "一个模型，连接多种神经信号、实验范式与语言知识。",
      images: [{ url: socialImage, width: 1200, height: 630 }],
      locale: "zh_CN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "NeuroWeave｜开源脑科学基础模型",
      description: "一个模型，连接多种神经信号、实验范式与语言知识。",
      images: [socialImage],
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
