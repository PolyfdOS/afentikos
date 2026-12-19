import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/site-header";
import { logIn } from "./actions";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <AuthForm mode="login" action={logIn} next={typeof next === "string" ? next : undefined} />
      </main>
    </>
  );
}

// Reads the request (cookies / search params): render on demand.
export const instant = false;
