import type { Metadata } from "next";
import "./globals.css";
import AntdProvider from "../components/AntdProvider";
import AppLayout from "../components/AppLayout";

export const metadata: Metadata = {
  title: "Builder Fusion",
  description: "Builder Fusion starter template — Ant Design + Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AntdProvider>
          <AppLayout>{children}</AppLayout>
        </AntdProvider>
      </body>
    </html>
  );
}
