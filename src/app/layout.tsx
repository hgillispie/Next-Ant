import type { Metadata } from "next";
import "./globals.css";
import AntdProvider from "../components/AntdProvider";

export const metadata: Metadata = {
  title: "Admin Portal | Multi-Tenant Management",
  description: "Enterprise multi-tenant admin management portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AntdProvider>{children}</AntdProvider>
      </body>
    </html>
  );
}
