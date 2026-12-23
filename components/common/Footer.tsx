import { contactEmail, contactPhone, githubUrl, linkedinUrl, phoneHref } from "@/lib/contact";
import Image from "next/image";
const LINKS = [["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
const STACK = ["React", "Next.js", "TypeScript", "Node.js", "Go", "PostgreSQL", "Redis", "MCP", "RAG"];

const linkStyle = "text-slate-600 underline-offset-4 hover:text-violet-700 hover:underline dark:text-slate-300 dark:hover:text-violet-300";

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-slate-900 dark:bg-[#0b101a] dark:text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/icon.svg" alt="" width={44} height={44} className="size-11 rounded-xl" />
            <h2 className="text-3xl font-bold">Akash Meena</h2>
          </div>
          <p className="mt-1 text-lg font-semibold text-violet-700 dark:text-violet-300">Full stack developer</p>
          <p className="mt-3 max-w-[46ch] leading-7 text-slate-600 dark:text-slate-400">
            I build web apps, admin dashboards, REST APIs and AI systems. Currently a Software Developer at Phoenix Advanced Softwares, Jaipur.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {STACK.map((s) => (
              <li key={s} className="rounded-md bg-white px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">{s}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h3 className="font-bold">Explore</h3>
          <ul className="mt-3 space-y-2">
            {LINKS.map(([name, href]) => (
              <li key={name}><a href={href} className={linkStyle}>{name}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-bold">Get in touch</h3>
          {contactEmail && <p className="mt-3"><a href={`mailto:${contactEmail}`} className={`${linkStyle} break-all`}>{contactEmail}</a></p>}
          {contactPhone && <p className="mt-2"><a href={phoneHref} className={linkStyle}>{contactPhone}</a></p>}
          {(githubUrl || linkedinUrl) && <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>GitHub ↗</a>}
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>LinkedIn ↗</a>}
          </div>}
          <p className="mt-2 text-slate-700 dark:text-slate-300">Jaipur, Rajasthan, India</p>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Open to hearing about jobs and projects.</p>
        </div>
      </div>
      <p className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">© 2026 Akash Meena</p>
    </footer>
  );
}
