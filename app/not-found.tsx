import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh items-center overflow-hidden bg-slate-50 px-6 py-16 text-slate-950 dark:bg-[#0b101a] dark:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-violet-200/60 blur-3xl dark:bg-violet-600/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        <div>
          <Link href="/" className="flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
            <span className="grid size-11 place-items-center rounded-xl bg-slate-950 text-sm font-bold tracking-tight text-white dark:bg-white dark:text-slate-950">AM</span>
            <span className="text-sm font-bold tracking-tight">Akash Meena</span>
          </Link>

          <div className="mt-16 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-800 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
            <Compass size={15} aria-hidden="true" /> Off the map
          </div>
          <p className="mt-6 text-[clamp(6rem,24vw,12rem)] font-bold leading-none tracking-[-0.1em] text-slate-900 dark:text-white" aria-label="Error 404">404<span className="text-violet-600 dark:text-violet-400">.</span></p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">This page got lost.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 dark:text-slate-300">The link may be outdated, or the address may have a typo. There is still plenty to explore.</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-6 py-3 font-semibold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"><ArrowLeft size={18} aria-hidden="true" /> Back home</Link>
            <Link href="/#projects" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-violet-500 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-white/20 dark:text-slate-200 dark:hover:text-violet-300">Explore projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>

        <div aria-hidden="true" className="relative hidden aspect-square w-full max-w-md items-center justify-center justify-self-center lg:flex">
          <div className="absolute inset-4 rounded-full border border-dashed border-violet-400/50 dark:border-violet-400/30" />
          <div className="absolute inset-14 rounded-full border border-slate-300 dark:border-white/15" />
          <div className="absolute inset-24 rounded-full border border-slate-300 dark:border-white/15" />
          <div className="absolute left-8 top-20 size-4 rounded-full bg-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.6)]" />
          <div className="absolute bottom-16 right-12 size-3 rounded-full bg-fuchsia-500 shadow-[0_0_25px_rgba(217,70,239,0.5)]" />
          <div className="relative grid size-32 place-items-center rounded-3xl border border-violet-300 bg-white text-violet-700 shadow-2xl shadow-violet-600/20 rotate-[-12deg] dark:border-violet-400/30 dark:bg-slate-900 dark:text-violet-300">
            <Compass size={56} strokeWidth={1.3} />
          </div>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Route unavailable</span>
        </div>
      </div>
    </main>
  );
}
