"use client";

import { useRef, useState, useLayoutEffect } from "react";
import {
  Activity,
  ArrowRight,
  Box,
  CodeXml,
  Cpu,
  Maximize2,
  Minus,
  Plus,
  Route,
  ScanFace,
  ShoppingBag,
  X,
  type LucideIcon,
} from "lucide-react";
import reviewer from "@/app/reviewer.png";

type Study = {
  label: string;
  icon: LucideIcon;
  challenge: string;
  stages: [string, string][];
  preview: () => React.ReactNode;
};

export const studies: Record<string, Study> = {
  "ai-code-reviewer": {
    label: "Code Reviewer",
    icon: CodeXml,
    challenge: "How can a developer check one function without connecting an entire repository?",
    stages: [
      [
        "Code input",
        "The editor accepts a pasted snippet or a file and suggests a language from the extension. The reviewer supports more than 20 languages.",
      ],
      [
        "Review API",
        "A Next.js endpoint prepares the review instructions and calls OpenRouter. Model selection stays on the server, so changing models leaves the editor intact.",
      ],
      [
        "Feedback",
        "The interface separates the explanation from the proposed rewrite. A developer can check the reasoning before copying a change.",
      ],
    ],
    preview: Reviewer,
  },
  "ai-benchmarking": {
    label: "AI Benchmarks",
    icon: Cpu,
    challenge: "Does a model that starts quickly still respond well after a laptop has warmed up?",
    stages: [
      [
        "Device",
        "OpenVINO identifies available processors. The framework can compare a CPU with an integrated Intel GPU and still run on a CPU-only laptop.",
      ],
      [
        "Workload",
        "Repeated runs expose latency changes over time. For TinyLlama, the first token and the remaining output are timed separately.",
      ],
      [
        "Report",
        "Streamlit shows response times alongside resource use. CSV and JSON exports let you compare runs after the session ends.",
      ],
    ],
    preview: Benchmarks,
  },
  freshmart: {
    label: "FreshMart",
    icon: ShoppingBag,
    challenge:
      "What if a shopper recognises an ingredient but doesn’t know what to type into search?",
    stages: [
      [
        "Find",
        "Next.js offers text and photo search. Product embeddings support matching by description, and a vision model handles images.",
      ],
      [
        "Order",
        "Zustand keeps the basket in the browser while Supabase stores accounts, addresses and orders. A customer can return to their order history.",
      ],
      [
        "Deliver",
        "Shoppers, admins and delivery staff need different views of the same order. Role checks route each person to the right tools.",
      ],
    ],
    preview: Basket,
  },
  "micro-expression": {
    label: "Vision",
    icon: ScanFace,
    challenge:
      "How can a laptop pick out a brief movement from a continuous video feed without a dedicated GPU?",
    stages: [
      [
        "Landmarks",
        "MediaPipe locates 478 facial landmarks. They give the pipeline consistent points to compare between frames.",
      ],
      [
        "Motion",
        "OpenCV measures optical flow between frames. The pipeline isolates the start, peak and end of a small movement.",
      ],
      [
        "Classify",
        "An SVM uses geometric features from the peak frame. It classifies visible movements. A person’s emotional state remains unknown.",
      ],
    ],
    preview: Movement,
  },
  "ship-tracker": {
    label: "Ship Tracker",
    icon: Route,
    challenge:
      "How can a map combine several position feeds without making every viewer reload the page?",
    stages: [
      [
        "AIS feeds",
        "A Python service collects vessel reports from multiple feeds so the map has a single source of updates.",
      ],
      [
        "Spatial queries",
        "PostGIS handles geographic queries. Redis distributes changes between backend services and the WebSocket layer.",
      ],
      [
        "Live map",
        "FastAPI sends updates over WebSockets. React and Leaflet can move an individual marker as a new position arrives.",
      ],
    ],
    preview: Voyage,
  },
};

function Reviewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const image = (
    <img
      src={reviewer.src}
      width={reviewer.width}
      height={reviewer.height}
      alt="AI Code Reviewer with a sample cart total function in its editor"
    />
  );
  return (
    <>
      <button
        className="review-shot"
        aria-label="Enlarge project screenshot"
        onClick={() => dialog.current?.showModal()}
      >
        {image}
        <Maximize2 size={20} />
      </button>
      <dialog
        className="full-shot"
        ref={dialog}
        aria-label="AI Code Reviewer screenshot"
        onClick={() => dialog.current?.close()}
      >
        <button aria-label="Close screenshot">
          <X />
        </button>
        {image}
      </dialog>
    </>
  );
}

function Benchmarks() {
  const [llm, setLlm] = useState(true);
  return (
    <div className="experiment">
      <p className="lab-caption">Benchmark explorer</p>
      <div className="lab-switch">
        {["TinyLlama", "MobileNetV2"].map((n, i) => (
          <button key={n} onClick={() => setLlm(i === 0)} aria-pressed={llm === (i === 0)}>
            {n}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 480 135" aria-label="Illustration of request and response timing">
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} d={`M${8 + i * 15} 10v110`} stroke="#fff1" />
        ))}
        {llm ? (
          <>
            <rect x="8" y="43" width="129" height="54" rx="4" fill="#ff7f31" />
            {Array.from({ length: 17 }, (_, i) => (
              <rect key={i} x={148 + i * 19} y={43} width="12" rx="2" height={54} fill="#a0bcce" />
            ))}
          </>
        ) : (
          Array.from({ length: 7 }, (_, i) => (
            <rect
              x={8 + i * 67}
              y="43"
              width="56"
              height="54"
              key={i}
              rx="4"
              fill={i === 0 ? "#ff7f31" : "#a0bcce"}
            />
          ))
        )}
      </svg>
      <h3>{llm ? "Time to first token" : "Inference latency"}</h3>
      <p>
        {llm
          ? "Separate the wait for the first word from the rate of generation."
          : "Compare the time each image takes to classify across repeated runs."}
      </p>
    </div>
  );
}

function Basket() {
  const products = [
    ["Tomatoes", 48],
    ["Green apples", 125],
    ["Baby spinach", 35],
  ] as const;
  const [counts, setCounts] = useState([1, 2, 1]);
  return (
    <div className="basket-demo">
      <div>
        <ShoppingBag size={20} />
        FreshMart <span>Sample basket</span>
      </div>
      {products.map(([title, price], i) => (
        <div key={title}>
          <b>{title}</b>
          <small>₹{price}</small>
          <button
            aria-label={"Remove " + title}
            disabled={!counts[i]}
            onClick={() => setCounts(counts.map((n, j) => (j === i ? n - 1 : n)))}
          >
            <Minus size={14} />
          </button>
          {counts[i]}
          <button
            aria-label={"Add " + title}
            onClick={() => setCounts(counts.map((n, j) => (j === i ? n + 1 : n)))}
          >
            <Plus size={14} />
          </button>
        </div>
      ))}
      <div>
        Basket total <output>₹{counts.reduce((sum, n, i) => sum + n * products[i][1], 0)}</output>
      </div>
    </div>
  );
}

function Movement() {
  const [frame, setFrame] = useState(45);
  const shift = Math.exp(-Math.pow((frame - 50) / 19, 2));
  return (
    <div className="movement-demo">
      <p className="lab-caption">Motion study · Frame {frame}</p>
      <svg viewBox="0 0 450 205" aria-hidden="true">
        <path
          d="M55 48V22H92 M358 22h37v26M55 155v26h37m266 0h37v-26"
          stroke="#ff9147"
          fill="none"
        />
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${225 + side * 72} 101)`}>
            {Array.from({ length: 18 }, (_, i) => {
              const x = i * 6 - 51,
                y = 1 - Math.pow(x / 52, 2);
              return (
                <g key={i}>
                  <circle cx={x} cy={-35 - y * (18 + shift * 27)} r="2.7" fill="#ff9147" />
                  <path d={`M${x} ${-35 - y * 18}v${-shift * y * 27}`} stroke="#ff914780" />
                  <circle cx={x} cy={-y * 18} r="2.1" fill="#bad8e3" />
                  <circle cx={x} cy={y * 18} r="2.1" fill="#bad8e3" />
                </g>
              );
            })}
            <circle r="11" fill="none" stroke="#bad8e3" />
          </g>
        ))}
      </svg>
      <input
        type="range"
        min="0"
        max="100"
        value={frame}
        onChange={(e) => setFrame(e.target.valueAsNumber)}
        aria-label="Scrub through motion example"
      />
      <p>Move through the frames to track the brow landmarks.</p>
    </div>
  );
}

function Voyage() {
  const [progress, setProgress] = useState(58);
  const route = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const path = route.current;
    if (!path) return;
    const point = path.getPointAtLength((progress / 100) * path.getTotalLength());
    marker.current?.setAttribute("transform", "translate(" + point.x + "," + point.y + ")");
  }, [progress]);
  return (
    <div className="voyage-demo">
      <p className="lab-caption">Vessel position · Sample route</p>
      <svg viewBox="0 0 500 246" aria-label="Illustrative vessel path between two ports">
        <path
          fill="#2b4855"
          d="M0 0h280l-34 29-60 6-19 34-39 7-6 32-24 5-38 52-60 8ZM500 60l-45 4-36 29 1 27-33 10-8 35-67 26-48 55h236Z"
        />
        {Array.from({ length: 17 }, (_, i) => (
          <path stroke="#91b7c423" key={i} d={`M${i * 30} 0v246M0 ${i * 30}h500`} />
        ))}
        <path
          ref={route}
          d="M60 173 Q171 188 231 130 T414 86"
          stroke="#ffa564"
          strokeDasharray="6 5"
          strokeWidth="2"
          fill="none"
        />
        <g fill="#d5edf6">
          <circle cx="60" cy="173" r="5" />
          <circle cx="414" cy="86" r="5" />
        </g>
        <g ref={marker}>
          <circle r="27" fill="#ff842d28" stroke="#ffa66a" />
          <path d="M13 -10 0 12 -2 1 -13 -2Z" fill="#ff9b51" />
        </g>
      </svg>
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) => setProgress(e.target.valueAsNumber)}
        aria-label="Move vessel along sample route"
      />
    </div>
  );
}

export function CasePanel({ id }: { id: string }) {
  const [architecture, setArchitecture] = useState(false);
  const [stage, setStage] = useState(0);
  const study = studies[id];
  const Preview = study.preview;
  return (
    <aside className="showcase" key={id} aria-label={study.label + " case study"}>
      <div className="case-tabs">
        <button aria-pressed={!architecture} onClick={() => setArchitecture(false)}>
          <Activity size={16} />
          {id === "ai-code-reviewer" ? "Screenshot" : "Interactive example"}
        </button>
        <button aria-pressed={architecture} onClick={() => setArchitecture(true)}>
          <Box size={16} />
          Architecture
        </button>
      </div>
      <div className="case-display">
        {architecture ? (
          <div className="architecture">
            <p className="lab-caption">Data flow · Select a stage</p>
            <div>
              {study.stages.map(([name], i) => (
                <button key={name} aria-pressed={stage === i} onClick={() => setStage(i)}>
                  <span>0{i + 1}</span>
                  {name}
                  {i < 2 && <ArrowRight size={15} />}
                </button>
              ))}
            </div>
            <p aria-live="polite">{study.stages[stage][1]}</p>
          </div>
        ) : (
          <Preview />
        )}
      </div>
    </aside>
  );
}

export function ProjectStrip({ id }: { id: string }) {
  return (
    <div className="project-strip" aria-label="Featured case studies">
      {Object.entries(studies).map(([key, { label, icon: Icon }]) => (
        <a key={key} href={"#work/" + key} aria-current={id === key ? "true" : undefined}>
          <Icon size={19} />
          {label}
        </a>
      ))}
    </div>
  );
}
