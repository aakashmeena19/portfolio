"use client";

import { useRef, useState } from "react";
import { contactEmail } from "@/lib/contact";


const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

// size, position, colours, depth (mouse movement), float time
const ORBS = [
  ["h-56 w-56", "left-[6%] top-[8%]", "#f0abfc,#7c3aed", 50, "7s"],
  ["h-72 w-72", "right-[4%] bottom-[4%]", "#67e8f9,#2563eb", 30, "9s"],
  ["h-24 w-24", "right-[18%] top-[10%]", "#fda4af,#db2777", 80, "5s"],
  ["h-16 w-16", "left-[20%] bottom-[12%]", "#6ee7b7,#059669", 100, "6s"],
];

const CSS = `
@keyframes gl-float{50%{translate:0 -24px}}
.gl-orb{animation:gl-float ease-in-out infinite;transform:translate(calc(var(--mx,0) * var(--d)),calc(var(--my,0) * var(--d)));transition:transform .3s}
.gl-card{transform-style:preserve-3d;transform:rotateY(calc(var(--mx,0) * 14deg)) rotateX(calc(var(--my,0) * -10deg));transition:transform .2s}
.gl-card>*{transform:translateZ(40px)}
@media(prefers-reduced-motion:reduce){.gl-orb{animation:none}.gl-orb,.gl-card{transform:none}}
`;

const field =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 font-normal text-slate-900 outline-none placeholder:text-slate-500 focus:border-violet-500 focus:ring-4 focus:ring-violet-400/20 dark:border-white/20 dark:bg-slate-950/40 dark:text-white dark:placeholder:text-slate-400";

export default function Contact() {
  const section = useRef(null);
  const [status, setStatus] = useState("idle");

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = section.current.getBoundingClientRect();
    section.current.style.setProperty("--mx", (e.clientX - r.left) / r.width - 0.5);
    section.current.style.setProperty("--my", (e.clientY - r.top) / r.height - 0.5);
  };

  const send = async (e) => {
    e.preventDefault();
    if (!ACCESS_KEY) {
      setStatus("unconfigured");
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("access_key", ACCESS_KEY);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={section} onPointerMove={move} className={` relative scroll-mt-[76px] overflow-hidden bg-slate-50 px-6 py-24 text-slate-900 dark:bg-[#0b101a] dark:text-white [perspective:1200px]`}>
      <style>{CSS}</style>
      {ORBS.map(([size, place, colors, depth, time]) => (
        <div key={place} aria-hidden="true" className={`gl-orb pointer-events-none absolute rounded-full ${size} ${place}`}
          style={{ background: `radial-gradient(circle at 30% 28%,${colors} 55%,transparent)`, "--d": `${depth}px`, animationDuration: time }} />
      ))}

      <form onSubmit={send} className="gl-card relative mx-auto max-w-lg space-y-5 rounded-3xl border border-slate-200 bg-white/80 p-7 shadow-[0_40px_80px_rgba(15,23,42,.12)] backdrop-blur-xl dark:border-white/20 dark:bg-white/10 dark:shadow-[0_40px_80px_rgba(0,0,0,.5)] sm:p-10">
        <div>
          <h2 className={`font-bold text-4xl tracking-tight sm:text-5xl`}>Let’s talk</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-200">Hiring or have a project? Send me a message.</p>
          {contactEmail && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Or email <a href={`mailto:${contactEmail}`} className="break-all font-semibold text-slate-900 underline dark:text-white">{contactEmail}</a></p>}
        </div>
        <label className="block text-sm font-semibold">Your name<input name="name" required autoComplete="name" placeholder="Priya Sharma" className={field} /></label>
        <label className="block text-sm font-semibold">Your email<input name="email" type="email" required autoComplete="email" placeholder="priya@company.com" className={field} /></label>
        <label className="block text-sm font-semibold">Subject<input name="subject" type="text" required maxLength={120} placeholder="Full stack developer opportunity" className={field} /></label>
        <label className="block text-sm font-semibold">Message<textarea name="message" rows={4} required placeholder="We have a full stack role and would like to talk..." className={`${field} resize-none`} /></label>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={status === "sending"} className="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p role="status" className="min-h-6 text-center text-sm">
          {status === "sent" && "Message sent. I will reply by email."}
          {status === "error" && (contactEmail ? "Message not sent. Please email me directly." : "Message not sent. Please try again later.")}
          {status === "unconfigured" && (contactEmail ? "Form email is not configured yet. Please email me directly above." : "Form email is not configured yet. Please try again later.")}
        </p>
      </form>
    </section>
  );
}
