import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy" };

// DRAFT to adapt with the legal-morocco skill. Not legal advice.
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-semibold">Privacy</h1>
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
          <p>{site.name} collects only what is needed to provide the service: your email and the data you add. It is stored securely and each account can only see its own data.</p>
          <p>You can ask to see or delete your data at any time: {site.contactEmail}</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
