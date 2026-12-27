import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/600.css";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "SignalIQ",
  description: "Signals, outreach and proposals for the IMR sales team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <Suspense fallback={<div className="hidden w-[248px] shrink-0 lg:block" />}>
            <Sidebar />
          </Suspense>
          {/* One white workspace sits on the canvas; the menu stays outside it. */}
          <div className="flex min-w-0 flex-1 flex-col lg:py-2.5 lg:pr-2.5">
            <div className="flex min-w-0 flex-1 flex-col bg-paper shadow-panel max-lg:rounded-t-[22px] lg:rounded-[22px] lg:ring-1 lg:ring-rule">
              <Suspense fallback={<div className="h-[60px] border-b border-rule" />}>
                <TopBar />
              </Suspense>
              <main className="flex-1 px-4 pt-7 pb-14 md:px-8 xl:px-10">
                <div className="mx-auto max-w-[1180px]">{children}</div>
              </main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
