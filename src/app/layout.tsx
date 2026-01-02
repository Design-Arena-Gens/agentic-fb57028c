import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axeclusive LinkedIn Planner",
  description:
    "30-day LinkedIn content plan and ready-to-use posts for Axeclusive corporate events."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-axeclusive-cream via-white to-axeclusive-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
          {children}
        </div>
      </body>
    </html>
  );
}

