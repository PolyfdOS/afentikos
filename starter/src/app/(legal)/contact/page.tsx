import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact" };

// DRAFT to adapt with the legal-morocco skill. Not legal advice.
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-semibold">Contact</h1>
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
          <p>Questions, problems or ideas? Write to <a className="text-foreground underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. We reply within 24 hours.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
