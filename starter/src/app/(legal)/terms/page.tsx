import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms of use" };

// DRAFT to adapt with the legal-morocco skill. Not legal advice.
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-semibold">Terms of use</h1>
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
          <p>These terms explain how {site.name} works, what you pay, and how to cancel. Draft: to complete before launch.</p>
          <p>Contact: {site.contactEmail}</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
