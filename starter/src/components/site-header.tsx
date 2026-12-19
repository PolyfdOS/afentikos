import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display text-lg font-semibold">{site.name}</Link>
        <nav className="flex items-center gap-2">
          <Link href="/#pricing" className="hidden px-3 text-sm text-muted-foreground hover:text-foreground sm:inline">Pricing</Link>
          <Link href="/login" className={buttonVariants({ variant: "ghost", size: "lg" })}>Log in</Link>
          <Link href="/signup" className={buttonVariants({ size: "lg" })}>{site.hero.primaryCta}</Link>
        </nav>
      </div>
    </header>
  );
}
