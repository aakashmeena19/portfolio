

type Project = {
  name: string;
  what: string;
  did: string[];
  stack: string[];
  numbers?: { value: string; label: string }[];
  live?: string; // add a URL and the "Visit" link appears
};

const PROJECTS: Project[] = [
  {
    name: "Times Auto",
    what: "Car research platform covering brands, models, variants, prices and articles.",
    numbers: [
      { value: "40+", label: "brands" },
      { value: "900+", label: "models" },
      { value: "6,000+", label: "variants" },
    ],
    did: [
      "Built the Next.js website, the Vite admin dashboard and the Go backend.",
      "Filled the car database using web scraping, and kept specs, prices, launches and discontinued models up to date.",
      "Set up AI workflows to research, write, illustrate, categorise and tag articles.",
      "Added a chatbot that uses tool calling to answer users’ questions.",
      "Automated fuel price updates and posting to Instagram, Facebook and Threads.",
    ],
    stack: ["Next.js", "React", "Vite", "TypeScript", "Go", "PostgreSQL", "Redis"],
  },
  {
    name: "V3Cars",
    what: "Live automotive website with an admin dashboard that manages its content.",
    numbers: [{ value: "80+", label: "admin modules" }],
    did: [
      "Developed admin modules for brands, models, variants, specifications and articles.",
      "Wrote backend APIs in Node.js and TypeScript with MySQL.",
      "Connected third-party APIs for Sell Used Car and built customer lead management.",
      "Improved the interface of the existing website.",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"],
  },
  {
    name: "SalonLock",
    what: "Booking and staff management for many salons on one platform.",
    did: [
      "Built logins, roles and permissions, from super admin to customer.",
      "Added booking that checks staff availability to prevent double bookings.",
      "Added leave requests with manager approval. Staff on leave can’t be booked.",
      "Built dashboards for salons, revenue, users and staff.",
      "Brought booking and management to a mobile app with Expo.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MySQL", "Expo React Native"],
  },
  {
    name: "Article publishing platforms",
    what: "Content websites, each with its own site, admin dashboard and backend.",
    numbers: [{ value: "10+", label: "platforms" }],
    did: [
      "Built tools to write, edit, categorise and publish articles.",
      "Developed the Node.js APIs behind them.",
      "Added SEO basics: meta titles, descriptions and clean URLs.",
    ],
    stack: ["Next.js", "React", "Node.js", "MySQL"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={` scroll-mt-[76px] bg-slate-50 text-slate-900 dark:bg-[#0b101a] dark:text-slate-100`}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <h2 id="projects-title" className={`font-bold text-4xl tracking-tight sm:text-5xl`}>
          Projects
        </h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">What each project is, and what I did on it.</p>

        {/* The line is the list's left border; each project has a dot on it */}
        <div className="ml-2 mt-12 border-l-2 border-violet-200 dark:border-violet-900">
          {PROJECTS.map((p) => (
            <article key={p.name} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-violet-600 bg-slate-50 dark:border-violet-400 dark:bg-[#0b101a]"
              />
              <h3 className={`font-bold text-2xl tracking-tight sm:text-3xl`}>{p.name}</h3>
              <p className="mt-2 max-w-prose text-lg text-slate-600 dark:text-slate-300">{p.what}</p>

              {p.numbers && (
                <p className="mt-3 font-semibold text-violet-700 dark:text-violet-400">
                  {p.numbers.map((n) => `${n.value} ${n.label}`).join(", ")}
                </p>
              )}

              <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-7 text-slate-600 marker:text-slate-400 dark:text-slate-300">
                {p.did.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <p className="mt-4 max-w-prose text-sm leading-6 text-slate-500 dark:text-slate-400">{p.stack.join(", ")}</p>

              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-semibold text-violet-700 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 dark:text-violet-400"
                >
                  Visit {p.name}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}