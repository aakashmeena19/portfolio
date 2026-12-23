"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const digit = "text-[28vw] font-bold leading-none tracking-tighter text-violet-700 dark:text-violet-400 sm:text-[min(11rem,22svh)]";

const button =
  "rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600";

// The "0" in 404: a lost AI robot whose eyes follow the cursor
function Robot() {
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    const look = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.3) * 12;
      if (eyes.current) eyes.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg viewBox="0 0 200 200" className="w-[34vw] max-w-[min(220px,28svh)] overflow-visible">
      <style>{`@keyframes nf-bob{50%{translate:0 -10px}}.nf-bot{animation:nf-bob 3s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.nf-bot{animation:none}}`}</style>
      <ellipse cx="100" cy="192" rx="52" ry="7" fill="#7c3aed" opacity="0.25" />
      <g className="nf-bot">
        <line x1="100" y1="42" x2="100" y2="18" stroke="#8b5cf6" strokeWidth="5" />
        <circle cx="100" cy="15" r="9" fill="#db2777" />
        <rect x="14" y="78" width="20" height="46" rx="10" fill="#7c3aed" />
        <rect x="166" y="78" width="20" height="46" rx="10" fill="#7c3aed" />
        <rect x="28" y="40" width="144" height="122" rx="42" fill="#c4b5fd" />
        <rect x="46" y="62" width="108" height="74" rx="28" fill="#15103a" />
        <g ref={eyes}>
          <circle cx="78" cy="92" r="11" fill="#6ee7b7" />
          <circle cx="122" cy="92" r="11" fill="#6ee7b7" />
        </g>
        <path d="M86 120 Q100 110 114 120" fill="none" stroke="#6ee7b7" strokeWidth="5" strokeLinecap="round" />
        <rect x="72" y="166" width="56" height="14" rx="7" fill="#7c3aed" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center overflow-hidden bg-white px-4 py-6 text-center sm:px-6 text-slate-900 dark:bg-[#0b101a] dark:text-slate-100">
      <title>Page not found | Akash Meena</title>

      <div aria-hidden="true" className="flex items-center justify-center gap-2 sm:gap-6">
        <span className={digit}>4</span>
        <Robot />
        <span className={digit}>4</span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Even my AI agent can’t find this page</h1>
      <p className="mt-2 max-w-[60ch] leading-7 text-slate-600 dark:text-slate-300">
        The link may be broken, or the page may have moved. Head home or take a look at my work.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link href="/" className={`${button} bg-slate-900 text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500`}>
          Go to home
        </Link>
        <Link href="/#projects" className={`${button} border border-slate-300 hover:border-violet-600 hover:text-violet-700 dark:border-slate-600 dark:hover:border-violet-400 dark:hover:text-violet-400`}>
          View my projects
        </Link>
      </div>

      <Link href="/#contact" className="mt-3 text-sm font-medium text-slate-600 underline underline-offset-4 dark:text-slate-300">
        Found a broken link? Tell me
      </Link>
    </main>
  );
}
