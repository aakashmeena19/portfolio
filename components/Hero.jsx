"use client";

import { useEffect, useState } from "react";
import { githubUrl, linkedinUrl, contactEmail, contactPhone, phoneHref } from "@/lib/contact";


const NODES = {
  user: { label: "User", x: 240, y: 55, color: "#ea580c", info: "A visitor asks a question" },
  agent: { label: "AI agent", x: 240, y: 150, color: "#7c3aed", info: "Plans the steps and picks tools" },
  llm: { label: "LLM", x: 170, y: 250, color: "#2563eb", info: "Reasons and writes the answer" },
  rag: { label: "RAG", x: 310, y: 250, color: "#059669", info: "Fetches the right context" },
  mcp: { label: "MCP server", x: 240, y: 350, color: "#db2777", info: "Exposes tools in a standard way" },
  tools: { label: "APIs and DB", x: 240, y: 445, color: "#b45309", info: "Where the real data lives" },
};

const LAYERS = [["tools"], ["mcp"], ["llm", "rag"], ["agent"], ["user"]];
const WIRES = [["user", "agent"], ["agent", "llm"], ["agent", "rag"], ["agent", "mcp"], ["mcp", "tools"]];
const FLOW = ["user", "agent", "rag", "agent", "llm", "agent", "mcp", "tools", "mcp", "agent", "llm", "agent", "user"];
const STEPS = [
  "Question goes to the agent", "Agent asks for context", "Relevant docs come back",
  "Context goes to the LLM", "LLM asks for a tool", "Agent calls the MCP server",
  "Tool queries the data", "Result returns to MCP", "Result returns to the agent",
  "LLM gets the result", "Answer is written", "Answer reaches the user",
];

function ArchVisual() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    motion.addEventListener("change", syncMotion);
    const initialCheck = window.setTimeout(syncMotion, 0);
    return () => {
      window.clearTimeout(initialCheck);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 1300);
    return () => clearInterval(id);
  }, [playing]);

  const from = FLOW[step];
  const to = FLOW[step + 1];
  const active = picked ?? to;
  const toggle = (key) => {
    const next = picked === key ? null : key;
    setPicked(next);
    setPlaying(next === null);
  };

  return (
    <div className="mx-auto w-full max-w-[520px] text-slate-900 dark:text-slate-100">
      <svg viewBox="0 0 480 500" className="w-full" role="group" aria-label="AI agent system in 3D layers">
        {LAYERS.map((keys) => {
          const y = NODES[keys[0]].y;
          const on = keys.includes(active);
          const color = on ? NODES[active].color : "#cbd5e1";
          return (
            <g key={keys[0]} style={{ transform: `translateY(${on ? -6 : 0}px)`, transition: "transform .5s" }}>
              <ellipse cx="240" cy={y + 34} rx="120" ry="14" fill="#0f172a" opacity="0.05" />
              <path d={`M80 ${y} L240 ${y + 42} L240 ${y + 53} L80 ${y + 11} Z`} fill={color} opacity="0.55" />
              <path d={`M400 ${y} L240 ${y + 42} L240 ${y + 53} L400 ${y + 11} Z`} fill={color} opacity="0.8" />
              <path
                d={`M240 ${y - 42} L400 ${y} L240 ${y + 42} L80 ${y} Z`}
                className={on ? "fill-white dark:fill-slate-700" : "fill-slate-50 dark:fill-slate-800"}
                stroke={color}
                strokeWidth={on ? 2 : 1}
              />
            </g>
          );
        })}

        {WIRES.map(([a, b]) => (
          <line key={a + b} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
            stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 5" />
        ))}
        <line x1={NODES[from].x} y1={NODES[from].y} x2={NODES[to].x} y2={NODES[to].y}
          stroke={NODES[to].color} strokeWidth="3" strokeLinecap="round" />

        {Object.entries(NODES).map(([key, n]) => {
          const on = key === active;
          const w = n.label.length > 5 ? 108 : 66;
          return (
            <g key={key} role="button" tabIndex={0} aria-label={`${n.label}: ${n.info}`}
              aria-pressed={picked === key} className="cursor-pointer"
              onClick={() => toggle(key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(key);
                }
              }}>
              <rect x={n.x - w / 2} y={n.y - 16} width={w} height="32" rx="16"
                className={on ? undefined : "fill-white dark:fill-slate-800"} fill={on ? n.color : undefined} stroke={n.color} strokeWidth="1.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="600"
                className={on ? "fill-white" : "fill-slate-900 dark:fill-slate-100"}>
                {n.label}
              </text>
            </g>
          );
        })}

        {!picked && (
          <g style={{ transform: `translate(${NODES[to].x}px, ${NODES[to].y - 25}px)`, transition: "transform .9s ease-in-out" }}>
            <circle r="11" fill={NODES[to].color} opacity="0.2" />
            <circle r="5" fill={NODES[to].color} />
          </g>
        )}
      </svg>

      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="min-h-10 text-sm text-slate-600 dark:text-slate-300">
          {picked ? NODES[picked].info : STEPS[step]}
        </p>
        <button type="button"
          onClick={() => {
            setPicked(null);
            setPlaying(!playing);
          }}
          className="shrink-0 rounded-full border border-slate-300 px-4 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800">
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

const STACK = ["React", "Next.js", "TypeScript", "Node.js", "Go", "PostgreSQL", "Redis", "MCP", "RAG"];

const STATS = [
  ["6,000+", "car variants in the Times Auto database"],
  ["80+", "admin modules built for V3Cars"],
  ["10+", "article publishing platforms"],
];

const link =
  "rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600";

export default function Hero() {
  return (
    <section className={` flex min-h-svh items-center bg-white text-slate-900 dark:bg-[#0b101a] dark:text-slate-100`}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-14 sm:gap-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        <div className="min-w-0">
          <p className="mb-5 text-base font-medium text-slate-600 dark:text-slate-300">
            Software Developer at Phoenix Advanced Softwares, Jaipur
          </p>
          <h1 className={`font-bold text-5xl leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl`}>
            Akash Meena
            <span className="mt-3 block text-3xl text-violet-700 dark:text-violet-400 sm:text-4xl">
              Full stack developer building web platforms and AI systems
            </span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-8 text-slate-600 dark:text-slate-300">
            I build web apps, admin dashboards, and REST APIs, then connect them with AI
            to solve real problems with real data.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${link} bg-slate-900 text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500`}>
              View my projects
            </a>
            <a href="/Akash_Meena_Resume.pdf" download="Akash_Meena_Resume.pdf" className={`${link} border border-slate-300 text-slate-700 hover:border-violet-600 hover:text-violet-700 dark:border-slate-600 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-violet-400`}>
              Download resume
            </a>
          </div>

          <div className="mt-5 flex flex-wrap gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {contactEmail && <a href={`mailto:${contactEmail}`} className="underline-offset-4 hover:underline">Email me</a>}
            {contactPhone && <a href={phoneHref} className="underline-offset-4 hover:underline">Call me</a>}
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">GitHub</a>}
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">LinkedIn</a>}
            <span>Jaipur, India</span>
          </div>

          <ul className="mt-8 flex max-w-xl flex-wrap gap-2" aria-label="Tech stack">
            {STACK.map((s) => (
              <li key={s} className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {s}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-2 border-t border-slate-200 pt-6 dark:border-slate-700 sm:gap-4">
            {STATS.map(([num, text]) => (
              <div key={num} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">{text}</dt>
                <dd className={`font-bold text-2xl sm:text-3xl`}>{num}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ArchVisual />
      </div>
    </section>
  );
}
