import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
import "@fontsource/libre-franklin/400.css";
import "@fontsource/libre-franklin/500.css";
import "@fontsource/libre-franklin/600.css";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "SignalIQ",
  description: "Signals, outreach and proposals for the IMR sales team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <Suspense fallback={<div className="hidden w-[212px] shrink-0 border-r border-rule-strong bg-wash lg:block" />}>
            <Sidebar />
          </Suspense>
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="flex items-center gap-2 border-b border-rule px-5 py-1.5 text-[12px] text-muted md:px-9 xl:px-12">
              <span className="h-[7px] w-[7px] shrink-0 bg-signal" aria-hidden />
              <span>
                Sample data<span className="hidden sm:inline">: every company, person and event on these screens is fictional.</span>
              </span>
            </p>
            <main className="flex-1 px-5 pt-8 pb-16 md:px-9 xl:px-12">
              <div className="mx-auto max-w-[1180px]">{children}</div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
