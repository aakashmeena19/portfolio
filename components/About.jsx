"use client";

import { useEffect, useRef } from "react";


const SKILLS = [
  "React", "Next.js", "TypeScript", "Node.js", "Go", "Express.js", "PostgreSQL",
  "MySQL", "Redis", "Prisma", "Tailwind CSS", "AI Agents", "RAG", "MCP",
  "Tool Calling", "Web Scraping",
];
const SKILL_TIME = 2200; // milliseconds each skill stays

function Globe() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const colors = ["#db2777", "#7c3aed", "#2563eb", "#059669"];
    const N = 260;
    const points = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [r * Math.cos(a), y, r * Math.sin(a)];
    });
    const links = [];
    points.forEach((p, i) =>
      points.forEach((q, j) => {
        if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.27) links.push([i, j]);
      })
    );

    let w = 0, h = 0, mx = 0, my = 0, tx = 0, ty = 0, turn = 0, frame;
    let skill = -1, anchor = 0, started = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Draws the current skill flying out of one point on the globe
    const drawSkill = (view, cx, cy, now) => {
      if (skill < 0 || now - started > SKILL_TIME) {
        skill = (skill + 1) % SKILLS.length;
        started = now;
        // start from a point on the front side, away from the very top and bottom
        const front = view
          .map((v, i) => i)
          .filter((i) => view[i][2] > 0.78 && Math.abs(points[i][1]) < 0.7);
        anchor = front[Math.floor(Math.random() * front.length)] ?? 0;
      }

      const t = (now - started) / SKILL_TIME;
      const grow = Math.min(1, t / 0.3);
      const out = 1 - Math.pow(1 - grow, 3); // fast start, soft stop
      const alpha = t > 0.75 ? Math.max(0, (1 - t) / 0.25) : grow;
      const [px, py] = view[anchor];
      const color = colors[skill % colors.length];
      const size = w < 900 ? 15 : 20;

      ctx.font = `600 ${size}px ${getComputedStyle(document.body).fontFamily}`;
      const boxW = ctx.measureText(SKILLS[skill]).width + 32;
      const boxH = size + 20;
      let x = px + (px - cx) * 0.45 * out;
      let y = py + (py - cy) * 0.35 * out - 30 * out;
      x = Math.min(w - boxW / 2 - 8, Math.max(boxW / 2 + 8, x));
      y = Math.min(h - boxH, Math.max(boxH, y));

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(px, py, 5 + grow * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(0.4 + 0.6 * out, 0.4 + 0.6 * out);
      ctx.beginPath();
      ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, boxH / 2);
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(SKILLS[skill], 0, 1);
      ctx.restore();
    };

    const draw = (now = performance.now()) => {
      tx += (mx - tx) * 0.04;
      ty += (my - ty) * 0.04;
      if (!still) turn += 0.0025;
      const R = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2;
      const ca = Math.cos(turn + tx), sa = Math.sin(turn + tx);
      const cb = Math.cos(0.35 + ty), sb = Math.sin(0.35 + ty);
      const view = points.map(([x, y, z]) => {
        const x1 = x * ca + z * sa;
        const z1 = z * ca - x * sa;
        const y2 = y * cb - z1 * sb;
        const z2 = y * sb + z1 * cb;
        const k = 3 / (3 - z2);
        return [cx + x1 * R * k, cy + y2 * R * k, (z2 + 1) / 2];
      });

      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      const ball = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.1, cx, cy, R * 1.08);
      ball.addColorStop(0, "#6d5ae6");
      ball.addColorStop(0.55, "#3b2a8c");
      ball.addColorStop(1, "#15103a");
      ctx.fillStyle = ball;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.04, 0, Math.PI * 2);
      ctx.fill();

      // half of a tilted orbit; the back half is drawn first, the front half last
      const orbit = (from, to) => {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#8b5cf6";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * 1.38, R * 0.38, -0.3, from, to);
        ctx.stroke();
      };
      ctx.globalCompositeOperation = "destination-over";
      orbit(Math.PI, Math.PI * 2);
      ctx.globalCompositeOperation = "source-over";

      // only the front side is drawn, so every line and dot stays sharp
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#c4b5fd";
      links.forEach(([i, j]) => {
        if (view[i][2] < 0.5 || view[j][2] < 0.5) return;
        ctx.globalAlpha = (view[i][2] - 0.5) * 0.9;
        ctx.beginPath();
        ctx.moveTo(view[i][0], view[i][1]);
        ctx.lineTo(view[j][0], view[j][1]);
        ctx.stroke();
      });
      view.forEach(([x, y, d], i) => {
        if (d < 0.5) return;
        ctx.globalAlpha = 1;
        ctx.fillStyle = ["#ffffff", "#93c5fd", "#f9a8d4", "#6ee7b7"][i % 4];
        ctx.beginPath();
        ctx.arc(x, y, (d - 0.5) * 5 + 0.6, 0, Math.PI * 2);
        ctx.fill();
      });
      orbit(0, Math.PI);
      if (!still) drawSkill(view, cx, cy, now);
      ctx.globalAlpha = 1;
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw();
    };
    const move = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    if (!still) {
      window.addEventListener("pointermove", move);
      draw();
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block aspect-square w-full" />;
}

const WORK = [
  ["Collect the data", "Scrapers and admin tools for car brands, models and variants."],
  ["Build the product", "Next.js front ends, Node.js and Go APIs, and SQL databases."],
  ["Add the AI", "Agents and chatbots that call tools and answer from real data."],
];

export default function About() {
  return (
    <section id="about" className={` scroll-mt-[76px] overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-2 lg:px-10">
        <div>
          <h2 className={`font-bold text-4xl leading-tight tracking-tight sm:text-5xl`}>
            From raw data to a product people use
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-8 text-slate-600 dark:text-slate-300">
            I’m Akash, a full stack developer in Jaipur. I like owning a feature from the database to the screen.
          </p>
          <ol className="mt-8 space-y-6 border-l-2 border-violet-200 pl-6 dark:border-violet-900">
            {WORK.map(([title, text]) => (
              <li key={title}>
                <h3 className={`font-bold text-xl`}>{title}</h3>
                <p className="mt-1 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto w-full max-w-[540px]">
          <Globe />
          <p className="sr-only">Skills: {SKILLS.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
