import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Tutor",
  description: "Learn programming with interactive lessons and an AI tutor.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
