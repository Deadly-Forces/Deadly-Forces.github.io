"use client";

import { useEffect, useRef, useState } from "react";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Braces,
  CalendarClock,
  Camera,
  ChartNoAxesCombined,
  CheckCheck,
  Clock3,
  CodeXml,
  Cpu,
  Database,
  FileSpreadsheet,
  FolderCheck,
  GitPullRequest,
  Globe,
  Image,
  Inbox,
  Layers,
  MessagesSquare,
  Network,
  Play,
  Radio,
  RotateCcw,
  ScanEye,
  Search,
  ShoppingBag,
  Workflow,
  Calculator,
  X,
  type LucideIcon,
} from "lucide-react";
import { profile } from "@/data/profile";

type Stage = [icon: LucideIcon, name: string, message: string];
type Offering = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  project: string;
  example: string;
  stages: [Stage, Stage, Stage];
};

export const services: Offering[] = [
  {
    id: "automation",
    icon: Workflow,
    title: "Workflow automation",
    description:
      "I turn repetitive tasks into scripts that sort files, check incoming data and flag exceptions for your team.",
    project: "zenith-os-assistant",
    example: "Organise incoming files",
    stages: [
      [Inbox, "Collect", "Four invoices and two photos arrive in one folder."],
      [FileSpreadsheet, "Classify", "File types and names determine where each item belongs."],
      [FolderCheck, "Organise", "Four PDFs go to Invoices and two images go to Photos."],
    ],
  },
  {
    id: "web",
    icon: AppWindow,
    title: "Full-stack web development",
    description:
      "I build storefronts, customer portals and admin tools, including sign-in, databases and mobile layouts.",
    project: "freshmart",
    example: "Place a grocery order",
    stages: [
      [ShoppingBag, "Checkout", "A customer confirms a basket of groceries."],
      [Database, "Save order", "The app saves the order and links it to the customer."],
      [Boxes, "Fulfil", "The packing team sees the new order in its queue."],
    ],
  },
  {
    id: "ai",
    icon: Cpu,
    title: "AI integration",
    description:
      "I add AI features to your existing tools, from photo search for shoppers to code review for developers.",
    project: "ai-code-reviewer",
    example: "Review a code change",
    stages: [
      [CodeXml, "Upload", "A developer submits a TypeScript function."],
      [Cpu, "Analyse", "The reviewer identifies a repeated calculation inside a loop."],
      [
        GitPullRequest,
        "Suggest",
        "The developer gets a suggested change and a reason to review it.",
      ],
    ],
  },
  {
    id: "data",
    icon: Braces,
    title: "APIs and live dashboards",
    description:
      "I connect your data sources and build dashboards that update as events arrive, so your team can act without refreshing.",
    project: "ship-tracker",
    example: "Track a vessel",
    stages: [
      [Radio, "Receive", "A vessel reports new coordinates."],
      [Network, "Stream", "The API sends the updated position to connected dashboards."],
      [Globe, "Display", "The map moves the vessel marker to its new location."],
    ],
  },
  {
    id: "vision",
    icon: ScanEye,
    title: "Computer vision",
    description:
      "I prototype video tools that track movement and highlight changes, then measure how well they run on your hardware.",
    project: "micro-expression",
    example: "Find movement in video",
    stages: [
      [Camera, "Capture", "The camera captures a short sequence of video frames."],
      [Image, "Compare", "The model compares key points across consecutive frames."],
      [Search, "Locate", "The viewer highlights the frames with the largest changes."],
    ],
  },
];

const reasons = [
  {
    icon: Layers,
    title: "One point of contact",
    text: "If checkout feels slow, I can trace the problem from the React screen to the database query. You work with me on both.",
    link: "#work/freshmart",
    label: "See FreshMart",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Measurable performance",
    text: "I compare model response times on your hardware so you can choose a setup that fits your users and budget.",
    link: "#work/ai-benchmarking",
    label: "See AI benchmarks",
  },
  {
    icon: MessagesSquare,
    title: "A clear delivery plan",
    text: "Once we agree on scope, I’ll estimate delivery and set a first milestone. You can try a working version and give feedback before handoff.",
    link: "#contact",
    label: "Talk through your scope",
  },
];

function Flow({ service, step }: { service: Offering; step: number }) {
  return (
    <svg className="flow" aria-hidden="true" viewBox="0 0 540 185">
      <defs>
        <linearGradient id="lid" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#576777" />
          <stop offset=".47" stopColor="#2b3741" />
          <stop offset="1" stopColor="#10171c" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#374653" />
          <stop offset=".5" stopColor="#1c252d" />
          <stop offset=".51" stopColor="#0a1016" />
          <stop offset="1" stopColor="#17212c" />
        </linearGradient>
        <radialGradient id="shine">
          <stop stopColor="#ff6818" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff6818" stopOpacity="0" />
        </radialGradient>
        <g id="tile">
          <path d="M-58 0v11l58 32 58-32V0" fill="url(#edge)" stroke="#485561" />
          <path d="M-58 0 0-32 58 0 0 32Z" fill="url(#lid)" stroke="#738393" />
        </g>
      </defs>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${95 + 175 * i} 98)`}>
          {[-1, 0, 1].map((offset) => (
            <path
              key={offset}
              transform={`translate(0 ${offset * 6})`}
              d="M0 0h55l18 -10h31l18 10h55"
              fill="none"
              stroke="#51616f"
              strokeWidth="1.15"
            />
          ))}
          <path
            className={step > i ? "signal lit" : "signal"}
            d="M0 0h55l18 -10h31l18 10h55"
            stroke="#ff822e"
            strokeWidth="2.4"
            fill="none"
          />
        </g>
      ))}
      {service.stages.map(([Icon, label], i) => {
        const hot = step === -1 ? i === 1 : step >= i;
        return (
          <g key={label} transform={`translate(${95 + 175 * i} 73)`}>
            <ellipse rx="89" ry="46" cy="33" fill={hot ? "url(#shine)" : "#06090c55"} />
            <use href="#tile" y="23" />
            <path
              d="M-56 20 0 51 56 20"
              stroke={hot ? "#ff721b" : "#648196"}
              strokeWidth="4"
              fill="none"
            />
            <use href="#tile" y="10" />
            <path
              d="M-56 4 0 35 56 4"
              stroke={hot ? "#ffad61" : "#7291a7"}
              strokeWidth="2"
              fill="none"
            />
            <use href="#tile" y="-5" />
            <g transform="translate(0 -5) scale(1 .58) rotate(45)">
              <Icon
                x="-19"
                y="-19"
                width="38"
                height="38"
                color={hot ? "#ff9a55" : "#dee7eb"}
                strokeWidth={1.65}
              />
            </g>
            <text x="0" y="91" fill={hot ? "#ffa064" : "#c1cad3"} fontSize="14" textAnchor="middle">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TimeEstimate() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [runs, setRuns] = useState(10);
  const [minutes, setMinutes] = useState(15);
  const [review, setReview] = useState(3);
  const saved = runs * (minutes - review);
  const hours = Math.floor(saved / 60);
  const remainder = saved % 60;
  return (
    <>
      <button className="calculator-open" onClick={() => dialog.current?.showModal()}>
        <Calculator size={17} />
        Estimate time saved by automation <ArrowUpRight size={16} />
      </button>
      <dialog
        ref={dialog}
        className="calculator"
        aria-label="Automation time estimate"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="dialog-title">
            <p className="eyebrow">Automation estimate</p>
            <button aria-label="Close estimate" onClick={() => dialog.current?.close()}>
              <X size={21} />
            </button>
          </div>
          <h2>How much time could you save?</h2>
          <p>Adjust the example for one repetitive task.</p>
          <label>
            Times per week <b>{runs}</b>
            <input
              type="range"
              min="1"
              max="100"
              value={runs}
              onChange={(e) => setRuns(e.target.valueAsNumber)}
            />
          </label>
          <label>
            Minutes per task today <b>{minutes}</b>
            <input
              type="range"
              min="1"
              max="120"
              value={minutes}
              onChange={(e) => {
                setMinutes(e.target.valueAsNumber);
                setReview(Math.min(review, e.target.valueAsNumber));
              }}
            />
          </label>
          <label>
            Minutes still needed for review <b>{review}</b>
            <input
              type="range"
              min="0"
              max={minutes}
              value={review}
              onChange={(e) => setReview(e.target.valueAsNumber)}
            />
          </label>
          <output aria-live="polite">
            {hours > 0 && hours + "h "}
            {(remainder > 0 || !hours) && remainder + "m"}
            <span> saved per week</span>
          </output>
          <p>
            Based on {runs} × {minutes - review} minutes saved. Setup and maintenance time are
            excluded.
          </p>
          <a
            className="button primary"
            href="#contact/automation"
            onClick={() => dialog.current?.close()}
          >
            Discuss automation <ArrowRight />
          </a>
        </div>
      </dialog>
    </>
  );
}

function Example({ service }: { service: Offering }) {
  const [step, setStep] = useState(-1);
  const running = step === 0 || step === 1;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), 1850);
    return () => clearTimeout(timer);
  }, [step, running]);
  const project = profile.projects.find((p) => p.id === service.project)!;
  return (
    <article className="sample">
      <div className="sample-top">
        <p className="eyebrow">Example workflow</p>
        <button onClick={() => setStep(0)} disabled={running}>
          {step === 2 ? <RotateCcw size={14} /> : <Play size={14} />}
          {running ? "Running…" : step === 2 ? "Replay" : "Run example"}
        </button>
      </div>
      <h2>{service.example}</h2>
      <Flow step={step} service={service} />
      <div className="sample-text" role="status">
        {step < 0 ? service.description : service.stages[step][2]}
      </div>
      <div className="sample-links">
        <a href={"#contact/" + service.id} className="button primary">
          Discuss project <ArrowRight />
        </a>
        <a className="proof-link" href={"#work/" + project.id}>
          Related project <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export function Services({ projectId }: { projectId?: string }) {
  const active = services.find((item) => item.id === projectId) ?? services[0];
  return (
    <div className="service-page">
      <div className="offer-grid">
        <div>
          <p className="eyebrow">Engineering services</p>
          <h1>
            How I can help<span>.</span>
          </h1>
          <p className="scope">Pick a service to see how it could work for your team.</p>
          <div className="offer-selector" aria-label="Services" role="group">
            {services.map(({ id, icon: Icon, title }) => (
              <a
                key={id}
                href={"#services/" + id}
                aria-current={active.id === id ? "true" : undefined}
              >
                <Icon size={20} strokeWidth={1.7} />
                {title}
                <ArrowRight size={18} />
              </a>
            ))}
          </div>
          <TimeEstimate />
        </div>
        <Example key={active.id} service={active} />
      </div>
      <details className="process">
        <summary>
          From first call to handoff <span>4 steps</span>
        </summary>
        <ol>
          <li>
            <strong>Scope</strong>We define the problem, examples and success criteria. I estimate
            delivery once we agree on scope.
          </li>
          <li>
            <strong>Prototype</strong>I show the main workflow early so you can check it against a
            real task.
          </li>
          <li>
            <strong>Build & test</strong>I connect your data, test typical inputs and walk through
            failure cases with you.
          </li>
          <li>
            <strong>Handoff</strong>You get the agreed source files, setup notes and a walkthrough
            of how to operate the feature.
          </li>
        </ol>
      </details>
      <section className="assurance">
        <div className="assurance-title">
          <h2>
            Why work with me<span>?</span>
          </h2>
          <div>
            <span>
              <Clock3 size={16} />
              Reply within 24 hours
            </span>
            <span>
              <CalendarClock size={16} />
              Mon – Fri, 10 AM – 6 PM IST
            </span>
          </div>
        </div>
        <div className="reasons">
          {reasons.map(({ icon: Icon, title, text, link, label }) => (
            <section key={title}>
              <h3>
                <Icon size={19} />
                {title}
              </h3>
              <p>{text}</p>
              <a className="proof-link" href={link}>
                {label} <ArrowUpRight size={15} />
              </a>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Availability() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="availability">
      <div>
        <Clock3 />
        <span>Local time</span>
        <strong>{time || "––:––"} IST</strong>
      </div>
      <div>
        <CalendarClock />
        <span>Mon – Fri</span>
        <strong>10 AM – 6 PM IST</strong>
      </div>
      <div>
        <CheckCheck />
        <span>First reply</span>
        <strong>{profile.availability.responseTime}</strong>
      </div>
    </div>
  );
}
