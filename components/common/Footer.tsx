const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const LINKS = [["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
const STACK = ["React", "Next.js", "TypeScript", "Node.js", "Go", "PostgreSQL", "Redis", "MCP", "RAG"];

const linkStyle = "text-slate-600 underline-offset-4 hover:text-violet-700 hover:underline dark:text-slate-300 dark:hover:text-violet-300";

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-slate-900 dark:bg-[#0b101a] dark:text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] lg:px-10">
        <div>
          <h2 className="text-3xl font-bold">Akash Meena</h2>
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
          {EMAIL && <p className="mt-3"><a href={`mailto:${EMAIL}`} className={`${linkStyle} break-all`}>{EMAIL}</a></p>}
          <p className="mt-2 text-slate-700 dark:text-slate-300">Jaipur, Rajasthan, India</p>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Open to hearing about jobs and projects.</p>
        </div>
      </div>
      <p className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">© 2026 Akash Meena</p>
    </footer>
  );
}
