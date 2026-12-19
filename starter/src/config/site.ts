// Everything a non-coder may want to change lives here. Afentikos edits this file first.
export type ThemeName = "premium" | "calm" | "souk" | "playful" | "corporate" | "minimal";

export const site = {
  name: "Your Product",
  tagline: "One clear sentence about the result your customer gets.",
  description: "A short description for Google and link previews.",
  theme: "calm" as ThemeName,
  locale: "en",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: "hello@example.com",
  hero: {
    title: "Stop losing customers to missed messages",
    subtitle: "Your clients book in 30 seconds. You see your whole day on your phone.",
    primaryCta: "Start free",
    secondaryCta: "See how it works",
  },
  problem: "Small businesses lose clients every week to missed calls and forgotten bookings.",
  steps: [
    { title: "Share your link", text: "Send it on WhatsApp or put it in your bio." },
    { title: "Clients choose a time", text: "They pick a free slot in a few taps." },
    { title: "You see your day", text: "Every booking, in order, on your phone." },
  ],
  benefits: [
    { icon: "Clock", title: "Save hours every week", text: "No more back-and-forth messages." },
    { icon: "Smartphone", title: "Made for the phone", text: "Fast on any phone, even on slow internet." },
    { icon: "ShieldCheck", title: "Your data stays yours", text: "Each account only sees its own data." },
    { icon: "Sparkles", title: "Looks professional", text: "Your clients see a clean, trustworthy page." },
  ],
  pricing: [
    { name: "Free", price: "0 MAD", period: "forever", features: ["Up to 20 items a month", "Email support"], cta: "Start free", highlighted: false },
    { name: "Pro", price: "99 MAD", period: "per month", features: ["Unlimited items", "Reminders", "Priority support"], cta: "Start 14-day trial", highlighted: true },
  ],
  faq: [
    { q: "Do I need to install anything?", a: "No. It works in the browser on any phone or computer." },
    { q: "Is my data safe?", a: "Each account can only see its own data, enforced by the database itself." },
    { q: "Can I cancel anytime?", a: "Yes. No commitment." },
    { q: "How do I pay?", a: "By bank transfer for now. Card payments are coming." },
  ],
} as const;
