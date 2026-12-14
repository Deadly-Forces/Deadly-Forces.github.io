"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, List, Pause, Play, Rotate3D, X } from "lucide-react";

import { profile } from "@/data/profile";

const extraSkills: Record<string, string[]> = {
  "ship-tracker": ["Python", "REST APIs", "PostgreSQL"],
  freshmart: ["React", "Tailwind CSS", "PostgreSQL", "DBMS"],
  "ai-benchmarking": ["AI benchmarking", "Machine learning"],
  "micro-expression": ["Machine learning"],
  diskcleaner: ["Bash", "GNU/Linux", "Linux administration", "Shell scripting"],
  "upgrading-linux": ["GNU/Linux", "Linux administration", "Shell scripting", "Ubuntu"],
};

const categories = [
  {
    title: "Web development",
    items: ["TypeScript", "Next.js", "React", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend & data",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "Supabase",
      "PostGIS",
      "DBMS",
    ],
  },
  {
    title: "AI & computer vision",
    items: [
      "Python",
      "Machine learning",
      "OpenVINO",
      "OpenCV",
      "MediaPipe",
      "scikit-learn",
      "AI benchmarking",
      "OpenRouter",
      "Streamlit",
    ],
  },
  {
    title: "Systems & automation",
    items: [
      "GNU/Linux",
      "Ubuntu",
      "Linux administration",
      "Bash",
      "Shell scripting",
      "PowerShell",
      "Git & GitHub",
      "Operating systems",
      "Vulnerability scanning",
    ],
  },
  {
    title: "Other skills & interests",
    items: [
      "Computer science",
      "Computer engineering",
      "Trading strategies",
      "Financial analysis",
      "Leadership",
      "Marketing strategy",
      "Copywriting",
    ],
  },
];

const core = new Set([
  "Python",
  "Next.js",
  "TypeScript",
  "React",
  "FastAPI",
  "PostgreSQL",
  "OpenVINO",
  "OpenCV",
  "Node.js",
  "WebSockets",
]);
// Keep neighboring technologies from clustering at one pole.
const skills = categories
  .slice(0, 4)
  .flatMap((group) => group.items)
  .map((name, i) => ({ name, order: ((i * 20) / 37) % 1 }))
  .sort((a, b) => a.order - b.order)
  .map((item) => item.name);
const points = skills.map((name, i) => {
  const y = 1 - (2 * (i + 0.5)) / skills.length;
  const radius = Math.sqrt(1 - y * y);
  const theta = Math.PI * (3 - Math.sqrt(5)) * i;
  return { name, x: radius * Math.cos(theta), y, z: radius * Math.sin(theta) };
});

function draw(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  yaw: number,
  pitch: number,
) {
  const cx = width / 2,
    cy = height / 2;
  const r = Math.min(width * 0.397, height * 0.441);
  const sinY = Math.sin(yaw),
    cosY = Math.cos(yaw),
    sinX = Math.sin(pitch),
    cosX = Math.cos(pitch);

  function project(x: number, y: number, z: number) {
    const depth = z * cosY - x * sinY;
    return {
      x: cx + r * (x * cosY + z * sinY),
      y: cy + r * (y * cosX - depth * sinX),
      z: y * sinX + depth * cosX,
    };
  }

  ctx.clearRect(0, 0, width, height);
  const metal = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.31, 0, cx, cy, r);
  metal.addColorStop(0, "#313c45");
  metal.addColorStop(0.72, "#11181e");
  metal.addColorStop(0.96, "#192630");
  metal.addColorStop(1, "#435461");
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.strokeStyle = "#c0dfff77";
  ctx.stroke();

  // Draw the visible halves of the latitude and longitude lines.
  function gridLine(at: (angle: number) => ReturnType<typeof project>) {
    ctx.beginPath();
    let visible = false;
    for (let i = 0; i <= 96; i++) {
      const p = at((i * Math.PI) / 48);
      if (p.z >= 0) {
        if (visible) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      }
      visible = p.z >= 0;
    }
    ctx.stroke();
  }
  ctx.strokeStyle = "#a9c7e326";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12;
    gridLine((t) => project(Math.cos(t) * Math.cos(a), Math.sin(t), Math.cos(t) * Math.sin(a)));
  }
  for (let i = -5; i <= 5; i++) {
    const y = Math.sin((i * Math.PI) / 12),
      h = Math.sqrt(1 - y * y);
    gridLine((t) => project(Math.cos(t) * h, y, Math.sin(t) * h));
  }
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60;
    const major = i % 10 === 0;
    const inner = r * 1.046;
    const outer = inner + (major ? 8 : 3);
    ctx.strokeStyle = major ? "#ff7d2b" : "#99bbd364";
    ctx.beginPath();
    ctx.moveTo(cx + inner * Math.cos(a), cy + inner * Math.sin(a));
    ctx.lineTo(cx + outer * Math.cos(a), cy + outer * Math.sin(a));
    ctx.stroke();
  }

  const labels = points
    .map((p) => ({ name: p.name, ...project(p.x, p.y, p.z) }))
    .filter((p) => p.z > -0.09)
    .sort((a, b) => b.z - a.z);
  const occupied: { name: string; x: number; y: number; w: number; h: number }[] = [];
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const p of labels) {
    const highlight = core.has(p.name);
    const size = Math.max(10, Math.min(17, r * 0.063)) * (0.91 + 0.46 * Math.max(0, p.z));
    ctx.font = (highlight ? "650 " : "520 ") + size + 'px "Inter Variable", sans-serif';
    const w = ctx.measureText(p.name).width / 2 + 6;
    const h = size * 0.72;
    const x = Math.min(width - w - 2, Math.max(w + 2, p.x));
    if (
      occupied.some((box) => Math.abs(x - box.x) < w + box.w && Math.abs(p.y - box.y) < h + box.h)
    )
      continue;
    occupied.push({ name: p.name, x, y: p.y, w, h });
    ctx.globalAlpha = Math.min(1, Math.max(0, p.z + 0.09) * 3);
    ctx.shadowColor = "#05070a";
    ctx.shadowBlur = 5;
    ctx.fillStyle = highlight ? "#ff8b42" : p.z > 0.4 ? "#f5f8fb" : "#c0cbd5";
    ctx.fillText(p.name, x, p.y);
    ctx.shadowBlur = 0;
  }
  ctx.globalAlpha = 1;
  return occupied;
}

function GlobeCanvas({
  playing,
  onSelect,
}: {
  playing: boolean;
  onSelect: (name: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orientation = useRef({ yaw: -2.9, pitch: 0.92 });
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const angles = orientation.current;
    let labels: ReturnType<typeof draw> = [];
    let travel = 0;
    function hit(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect();
      return labels.find(
        (label) =>
          Math.abs(event.clientX - bounds.left - label.x) < label.w &&
          Math.abs(event.clientY - bounds.top - label.y) < label.h + 3,
      );
    }
    let id = 0,
      previous = 0,
      visible = true,
      dirty = true;
    let pointer: number | null = null,
      lastX = 0,
      lastY = 0;
    function schedule() {
      if (!id && (visible || dirty) && !document.hidden) id = requestAnimationFrame(render);
    }
    function render(now: number) {
      id = 0;
      if ((!visible && !dirty) || document.hidden) return;
      dirty = false;
      if (visible && playing && pointer === null) {
        const elapsed = now - previous;
        schedule();
        if (elapsed < 32) return;
        angles.yaw += Math.min(50, elapsed) * 0.00014;
      }
      previous = now;
      labels = draw(ctx!, canvas.clientWidth, canvas.clientHeight, angles.yaw, angles.pitch);
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dirty = true;
      schedule();
    });
    resize.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    view.observe(canvas);
    function down(e: PointerEvent) {
      if (e.button !== 0 || !e.isPrimary) return;
      travel = 0;
      pointer = e.pointerId;
      canvas.setPointerCapture(pointer);
      lastX = e.clientX;
      lastY = e.clientY;
    }
    function move(e: PointerEvent) {
      if (pointer !== e.pointerId) {
        canvas.style.cursor = hit(e) ? "pointer" : "grab";
        return;
      }
      travel += Math.hypot(e.clientX - lastX, e.clientY - lastY);
      canvas.style.cursor = "grabbing";
      const sensitivity = 3.5 / canvas.clientWidth;
      angles.yaw += (e.clientX - lastX) * sensitivity;
      angles.pitch -= (e.clientY - lastY) * sensitivity;
      lastX = e.clientX;
      lastY = e.clientY;
      schedule();
    }
    function up(e: PointerEvent) {
      if (pointer === e.pointerId) {
        const target = hit(e);
        if (e.type === "pointerup" && travel < 6 && target) onSelect(target.name);
        canvas.style.cursor = "grab";
        pointer = null;
        schedule();
      }
    }
    function key(e: KeyboardEvent) {
      switch (e.key) {
        case "ArrowLeft":
          angles.yaw -= 0.22;
          break;
        case "ArrowRight":
          angles.yaw += 0.22;
          break;
        case "ArrowUp":
          angles.pitch += 0.22;
          break;
        case "ArrowDown":
          angles.pitch -= 0.22;
          break;
        default:
          return;
      }
      e.preventDefault();
      schedule();
    }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("lostpointercapture", up);
    canvas.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", schedule);
    document.fonts.ready.then(schedule);
    schedule();
    return () => {
      visible = false;
      cancelAnimationFrame(id);
      resize.disconnect();
      view.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [playing, onSelect]);
  return (
    <canvas
      ref={canvasRef}
      tabIndex={0}
      aria-label="3D tech stack. Drag or use arrow keys to rotate. Select List to read every skill."
    />
  );
}

export function SkillsTagSphere() {
  const [selected, setSelected] = useState("");
  const detail = useRef<HTMLElement>(null);
  useEffect(() => {
    if (selected) detail.current?.scrollIntoView({ block: "nearest" });
  }, [selected]);
  const related = profile.projects.filter(
    (p) => [...p.stack, ...(extraSkills[p.id] ?? [])].includes(selected) && !p.paperUrl,
  );
  const [list, setList] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return (
    <aside className="tech-stack" tabIndex={-1} aria-label="Tech stack">
      <div className="tech-toolbar">
        <h2>
          Tech stack<span>.</span>
        </h2>
        <div>
          <button
            aria-pressed={!list}
            onClick={() => {
              setSelected("");
              setList(false);
            }}
          >
            <Globe size={15} />
            3D
          </button>
          <button
            aria-pressed={list}
            onClick={() => {
              setSelected("");
              setList(true);
            }}
          >
            <List size={15} />
            List
          </button>
        </div>
      </div>
      {list ? (
        <div className="tech-list">
          {categories.map((group) => (
            <section key={group.title}>
              <h3>{group.title}</h3>
              <p>
                {group.items.map((item) => (
                  <button
                    key={item}
                    aria-pressed={selected === item}
                    onClick={() => setSelected(item)}
                  >
                    {item}
                  </button>
                ))}
              </p>
            </section>
          ))}
        </div>
      ) : (
        <>
          <GlobeCanvas playing={playing && !selected} onSelect={setSelected} />
          <div className="tech-controls">
            <span>
              <Rotate3D size={17} /> Drag or select a skill
            </span>
            <button
              onClick={() => {
                setSelected("");
                setPlaying(!playing || !!selected);
              }}
            >
              {playing && !selected ? (
                <>
                  <Pause size={14} />
                  Pause
                </>
              ) : (
                <>
                  <Play size={14} />
                  Spin
                </>
              )}
            </button>
          </div>
        </>
      )}
      {selected && (
        <section ref={detail} className="skill-detail" role="region" aria-label="Skill details">
          <button aria-label="Close skill details" onClick={() => setSelected("")}>
            <X size={17} />
          </button>
          <strong>{selected}</strong>
          <p>{categories.find((group) => group.items.includes(selected))?.title}</p>
          {related.length ? (
            related.map((p) => (
              <a key={p.id} href={"#work/" + p.id}>
                {p.name}
                <ArrowUpRight size={15} />
              </a>
            ))
          ) : (
            <a href="#contact">
              Ask me about {selected}
              <ArrowUpRight size={15} />
            </a>
          )}
        </section>
      )}
    </aside>
  );
}
