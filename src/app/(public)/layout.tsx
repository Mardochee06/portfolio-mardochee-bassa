import * as React from "react";
import { getSiteProfile } from "@/lib/data";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollChrome } from "@/components/motion/scroll-chrome";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getSiteProfile();

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollChrome />
      <Navbar displayName={profile.displayName} cvUrl={profile.cvUrl} />
      <main className="flex-1">{children}</main>
      <Footer profile={profile} />
    </div>
  );
}
