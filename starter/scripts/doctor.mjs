/* eslint-disable @typescript-eslint/no-unused-expressions */
// Checks the machine and the project setup without printing any secret value.
import { execSync } from "node:child_process";
import fs from "node:fs";

const ok = (m) => console.log(`OK    ${m}`);
const bad = (m) => console.log(`MISSING ${m}`);
const run = (c) => { try { return execSync(c, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return ""; } };

const major = Number(process.versions.node.split(".")[0]);
major >= 20 ? ok(`Node.js ${process.versions.node}`) : bad(`Node.js 20 or newer (found ${process.versions.node})`);
run("git --version") ? ok("git") : bad("git");
fs.existsSync("node_modules") ? ok("packages installed") : bad("packages: run npm install");

const env = fs.existsSync(".env.local") ? fs.readFileSync(".env.local", "utf8") : "";
const has = (k) => new RegExp(`^${k}=.+`, "m").test(env);
env ? ok(".env.local exists") : bad(".env.local (copy .env.example)");
has("NEXT_PUBLIC_SUPABASE_URL") ? ok("Supabase URL set") : bad("Supabase URL in .env.local");
has("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") || has("NEXT_PUBLIC_SUPABASE_ANON_KEY") ? ok("Supabase public key set") : bad("Supabase public key in .env.local");
/^NEXT_PUBLIC_.*(SECRET|SERVICE_ROLE)/m.test(env) ? bad("DANGER: a secret key has a NEXT_PUBLIC_ name") : ok("no secret exposed to the browser");
run("git ls-files .env.local") ? bad("DANGER: .env.local is tracked by git") : ok(".env.local not in git");
