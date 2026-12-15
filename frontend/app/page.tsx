import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Database,
  FileCode2,
  GitBranch,
  MessageSquareCode,
} from "lucide-react";

import { DevPilotIcon } from "@/components/icons/devpilot-icon";
import { BrandMark } from "@/components/layout/app-shell";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import { getGithubLoginUrl } from "@/lib/api";

const STEPS = [
  {
    n: "01",
    title: "Connect",
    body: "Sign in with GitHub. Public and private repos, read-only access.",
    icon: GitBranch,
  },
  {
    n: "02",
    title: "Index",
    body: "Code is chunked, embedded locally with Ollama and stored in pgvector.",
    icon: Database,
  },
  {
    n: "03",
    title: "Ask",
    body: "Every answer links back to the exact file and line range it came from.",
    icon: MessageSquareCode,
  },
];

function Waypoint({ file, lines }: { file: string; lines: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground">
      <FileCode2 className="size-3 text-primary" />
      {file}
      <span className="tabular text-foreground/70">:{lines}</span>
    </span>
  );
}

export default function HomePage() {
  return (
    <div className="relative min-h-svh overflow-hidden">
      <div className="dp-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_50%_0%,oklch(from_var(--primary)_l_c_h/0.16),transparent_65%)]" />

      <header className="relative z-10 mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <BrandMark />
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24">
        <section className="grid min-h-[calc(100svh-8rem)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="dp-rise space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
              <Compass className="size-3.5 text-primary" />
              RAG for your repositories · runs on local models
            </span>
            <h1 className="font-heading text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              Navigate any
              <br />
              codebase <span className="text-primary">by asking.</span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              DevPilot indexes your GitHub repositories and answers questions
              about them, with every claim pinned to the file and lines it came
              from.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getGithubLoginUrl()}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex items-center gap-2"
                )}
              >
                Continue with GitHub
                <ArrowRight className="size-4" />
              </a>
              <Link
                href="#how"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                How it works
              </Link>
            </div>
          </div>

          {/* Signature: a cited answer, with waypoints linked by a flight path */}
          <div className="dp-rise relative" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="rounded-2xl border bg-card p-1.5 shadow-[0_1px_2px_oklch(0_0_0/0.05),0_24px_48px_-24px_oklch(from_var(--primary)_l_c_h/0.35)]">
              <div className="flex items-center gap-1.5 border-b px-3 py-2.5">
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  acme/payments-api
                </span>
              </div>
              <div className="space-y-5 p-5">
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  Where do we retry failed webhook deliveries?
                </div>
                <div className="flex gap-3">
                  <DevPilotIcon className="size-7 rounded-lg" />
                  <div className="min-w-0 flex-1 space-y-3 text-sm">
                    <p className="text-foreground/90">
                      Retries are scheduled in{" "}
                      <code className="rounded bg-muted px-1 font-mono text-[12px]">
                        WebhookDispatcher
                      </code>{" "}
                      with exponential backoff, capped at five attempts. The
                      final failure is written to the dead-letter table.
                    </p>
                    <div className="relative space-y-2 border-l border-dashed border-primary/50 pl-4">
                      <Waypoint file="dispatch/WebhookDispatcher.java" lines="42–77" />
                      <br />
                      <Waypoint file="config/RetryPolicy.java" lines="12–30" />
                      <br />
                      <Waypoint file="db/DeadLetterRepo.java" lines="8–21" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Three steps, no black box
            </h2>
            <p className="hidden max-w-xs text-sm text-muted-foreground sm:block">
              Everything runs on your machine: Postgres, pgvector and Ollama.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="dp-rise bg-card p-6"
                style={{ "--i": i + 3 } as React.CSSProperties}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  <s.icon className="size-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
