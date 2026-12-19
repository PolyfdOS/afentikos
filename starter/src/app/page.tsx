import Link from "next/link";
import { Check, Clock, ShieldCheck, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = { Clock, Smartphone, ShieldCheck, Sparkles };

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,var(--accent),transparent_65%)] opacity-70" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 md:grid-cols-2 md:pt-24">
            <div className="min-w-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Badge variant="secondary" className="mb-5 h-auto max-w-full whitespace-normal py-1 text-left">{site.problem.split(".")[0]}</Badge>
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{site.hero.title}</h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">{site.hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/signup" className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base")}>{site.hero.primaryCta}</Link>
                <Link href="#how" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}>{site.hero.secondaryCta}</Link>
              </div>
            </div>
            <div className="min-w-0 animate-in fade-in zoom-in-95 duration-700">
              <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-primary/10">
                <div className="rounded-[1.5rem] bg-muted p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Today</p>
                  <p className="font-display mt-1 text-2xl font-semibold">6 bookings</p>
                  <ul className="mt-4 space-y-2">
                    {[["09:00", "Youssef", "Haircut"], ["10:30", "Amine", "Beard"], ["12:00", "Karim", "Haircut + beard"], ["15:30", "Omar", "Kids cut"]].map(([t, n, s]) => (
                      <li key={t} className="flex items-center justify-between rounded-xl bg-card px-4 py-3 text-sm shadow-sm">
                        <span className="font-semibold text-primary">{t}</span>
                        <span className="font-medium">{n}</span>
                        <span className="truncate text-muted-foreground">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="border-y border-border/60 bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-center text-3xl font-semibold sm:text-4xl">How it works</h2>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {site.steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {site.benefits.map((b) => {
              const Icon = icons[b.icon] ?? Sparkles;
              return (
                <div key={b.title} className="flex gap-4 rounded-2xl p-2">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Icon className="size-5" /></span>
                  <div><h3 className="font-semibold">{b.title}</h3><p className="text-muted-foreground">{b.text}</p></div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="pricing" className="border-t border-border/60 bg-muted/40">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-center text-3xl font-semibold sm:text-4xl">Simple pricing</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {site.pricing.map((plan) => (
                <Card key={plan.name} className={cn("p-2", plan.highlighted && "ring-2 ring-primary")}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-lg">{plan.name}{plan.highlighted && <Badge>Popular</Badge>}</CardTitle>
                    <p><span className="font-display text-4xl font-semibold">{plan.price}</span> <span className="text-muted-foreground">{plan.period}</span></p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><Check className="size-4 text-primary" />{f}</li>))}
                    </ul>
                    <Link href="/signup" className={cn(buttonVariants({ variant: plan.highlighted ? "default" : "outline", size: "lg" }), "mt-6 h-11 w-full")}>{plan.cta}</Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-center text-3xl font-semibold">Questions</h2>
          <div className="mt-10 divide-y divide-border">
            {site.faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium">{item.q}<span className="text-muted-foreground transition group-open:rotate-45">+</span></summary>
                <p className="mt-2 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-16 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
            <h2 className="font-display text-3xl font-semibold">Ready to start?</h2>
            <Link href="/signup" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-6 h-12 px-8 text-base")}>{site.hero.primaryCta}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
