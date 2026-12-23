"use client";

import { useState } from "react";


const GROUPS = [
  { title: "AI and intelligent systems", note: "Chatbots that answer from real data", color: "#7c3aed", wide: true,
    skills: ["LLM Integration", "AI Agents", "AI Chatbots", "RAG", "MCP", "Function Calling", "Tool Calling", "Prompt Engineering"] },
  { title: "Languages", note: "What I write in", color: "#ea580c",
    skills: ["JavaScript", "TypeScript", "Go"] },
  { title: "Frontend", note: "What people see and use", color: "#2563eb",
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux Toolkit", "Expo React Native"] },
  { title: "Backend", note: "APIs and business logic", color: "#059669",
    skills: ["Node.js", "Express.js", "REST APIs", "API Integration"] },
  { title: "Databases", note: "Where the data lives", color: "#b45309",
    skills: ["PostgreSQL", "MySQL", "Redis", "Prisma ORM"] },
  { title: "Automation and integrations", note: "Less manual work", color: "#db2777", wide: true,
    skills: ["Workflow Automation", "Web Scraping", "AI Content Generation", "Social Media APIs"] },
  { title: "Developer tools", note: "Daily kit", color: "#475569",
    skills: ["Git", "GitHub", "AI Coding Assistants"] },
];

const PROJECTS = {
  "Times Auto": ["TypeScript", "Go", "React.js", "Next.js", "REST APIs", "PostgreSQL", "Redis", "AI Agents", "AI Chatbots", "Tool Calling", "Web Scraping", "Workflow Automation", "AI Content Generation", "Social Media APIs", "AI Coding Assistants"],
  V3Cars: ["TypeScript", "React.js", "Tailwind CSS", "Node.js", "REST APIs", "API Integration", "MySQL"],
  SalonLock: ["React.js", "Next.js", "Expo React Native", "Node.js", "Express.js", "MySQL"],
  "Article platforms": ["React.js", "Next.js", "Node.js", "MySQL"],
};

function tilt(e) {
  if (e.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
}

function reset(e) {
  e.currentTarget.style.transform = "";
}

export default function Skills() {
  const [project, setProject] = useState(null);
  const used = project ? PROJECTS[project] : null;

  return (
    <section id="skills" className={` scroll-mt-[76px] bg-white text-slate-900 dark:bg-[#0b101a] dark:text-slate-100`}>
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <h2 className={`font-bold text-4xl tracking-tight sm:text-5xl`}>Skills</h2>
        <p className="mt-4 max-w-[54ch] text-lg leading-8 text-slate-600 dark:text-slate-300">
          Pick a project to see which of these I used to build it.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills by project">
          {[null, ...Object.keys(PROJECTS)].map((name) => (
            <button
              key={name ?? "all"}
              type="button"
              aria-pressed={project === name}
              onClick={() => setProject(name)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                project === name
                  ? "border-slate-900 bg-slate-900 text-white dark:border-violet-500 dark:bg-violet-600"
                  : "border-slate-300 bg-white hover:border-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:hover:border-violet-400"
              }`}
            >
              {name ?? "All skills"}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group) => (
            <div
              key={group.title}
              onPointerMove={tilt}
              onPointerLeave={reset}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-[transform,box-shadow] duration-200 ease-out hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 ${
                group.wide ? "sm:col-span-2" : ""
              }`}
              style={{ borderTop: `5px solid ${group.color}` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: `radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), ${group.color}1f, transparent 70%)` }}
              />
              <div className="relative">
                <h3 className={`font-bold text-xl`}>{group.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{group.note}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const on = used?.includes(skill);
                    return (
                      <li
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition duration-300 ${
                          used && !on ? "opacity-30" : ""
                        } ${on ? "-translate-y-0.5 text-white shadow-md" : "border-slate-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"}`}
                        style={on ? { backgroundColor: group.color, borderColor: group.color } : undefined}
                      >
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
