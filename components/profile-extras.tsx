"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, BookOpen, Github, Search, X } from "lucide-react";
import { profile } from "@/data/profile";

const milestones = [
  [
    "2023",
    "Started my B.Tech",
    "I joined SRM IST’s Vadapalani campus in Chennai to study computer science with a specialisation in AI and machine learning.",
  ],
  [
    "2024",
    "Version control",
    "I completed Microsoft’s introductory GitHub course. You can explore my public code and project documentation on GitHub.",
  ],
  [
    "2025",
    "First-author research",
    "I published a paper with four co-authors on adaptive control for human–robot interaction in industrial settings.",
  ],
  [
    "2026",
    "Deep learning and containers",
    "I completed coursework in deep learning with Python, Docker and Kubernetes.",
  ],
  [
    "2027",
    "Expected graduation",
    "I expect to graduate in 2027. I’m looking for internships in full-stack development, backend engineering and applied AI.",
  ],
];
export function Journey() {
  const [choice, setChoice] = useState(2);
  return (
    <div className="journey">
      <div>
        {milestones.map(([year], i) => (
          <button key={year} aria-pressed={i === choice} onClick={() => setChoice(i)}>
            {year}
          </button>
        ))}
      </div>
      <section aria-live="polite">
        <strong>{milestones[choice][1]}</strong>
        <p>{milestones[choice][2]}</p>
        {choice === 2 && (
          <a href="#research">
            Explore research <ArrowUpRight size={15} />
          </a>
        )}
      </section>
    </div>
  );
}

type Repository = {
  name: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};
export function ActivityPanel() {
  const [repos, setRepos] = useState<Repository[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const request = new AbortController();
    const timer = setTimeout(() => request.abort(), 8000);
    let mounted = true;
    fetch("https://api.github.com/users/Deadly-Forces/repos?sort=pushed&per_page=100", {
      signal: request.signal,
    })
      .then((res) => {
        if (!res.ok) throw Error();
        return res.json();
      })
      .then((items: Repository[]) => {
        if (mounted) setRepos(items.filter((item) => !item.fork && !item.archived));
      })
      .catch(() => {
        if (mounted) setFailed(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      mounted = false;
      clearTimeout(timer);
      request.abort();
    };
  }, []);
  return (
    <div className="github-panel">
      <a className="profile-source" href={profile.contact.github} target="_blank" rel="noreferrer">
        <Github size={18} /> @Deadly-Forces <ArrowUpRight size={16} />
      </a>
      {repos?.length ? (
        <>
          <p>Recently updated public repositories · Forks and archives excluded</p>
          {repos.slice(0, 4).map((repo) => (
            <a
              key={repo.name}
              href={profile.contact.github + "/" + encodeURIComponent(repo.name)}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                {repo.name}
                <small>{repo.language || "Repository"}</small>
              </span>
              <time dateTime={repo.pushed_at}>
                {new Date(repo.pushed_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </time>
            </a>
          ))}
        </>
      ) : failed || repos ? (
        <>
          <p>Live activity is unavailable. Explore these selected repositories instead.</p>
          {profile.projects
            .filter((p) => p.repoUrl)
            .slice(0, 3)
            .map((p) => (
              <a key={p.id} href={p.repoUrl} target="_blank" rel="noreferrer">
                {p.name}
                <ArrowUpRight size={16} />
              </a>
            ))}
        </>
      ) : (
        <p role="status">Loading public repositories…</p>
      )}
    </div>
  );
}

const answers = [
  [
    "What can Nikunj build?",
    "Full-stack applications, live dashboards, computer vision tools and custom scripts.",
    "#services",
    "hire strengths work developer software service",
  ],
  [
    "What can he automate?",
    "He can write scripts to sort files, check incoming data and flag records that need a person’s attention. Try the time savings calculator in Services.",
    "#services/automation",
    "automation repetitive tasks workflow",
  ],
  [
    "When can I expect delivery?",
    "Nikunj estimates delivery after agreeing on the scope. He works Monday to Friday, 10 AM–6 PM IST, and replies within 24 hours.",
    "#contact",
    "time schedule timeline deadline turnaround availability working hours timezone",
  ],
  [
    "What is his AI experience?",
    "He built a multi-model code reviewer and an OpenVINO dashboard for comparing CPU and GPU workloads.",
    "#work/ai-benchmarking",
    "python machine learning ml models inference llm benchmark ai",
  ],
  [
    "Which project shows backend skills?",
    "Ship Tracker brings together FastAPI, Redis, PostGIS and WebSockets to update vessel positions on a React map.",
    "#work/ship-tracker",
    "api real time database architecture",
  ],
  [
    "Is he available for internships?",
    "Yes. He is open to software engineering and AI/ML internships. He replies within 24 hours.",
    "#contact",
    "contact email book availability call timezone",
  ],
  [
    "Where does he study?",
    "Nikunj studies computer science at SRM IST, Chennai, with expected graduation in 2027.",
    "#about",
    "education degree university college languages graduation skills tech stack",
  ],
  [
    "Has he published research?",
    "Nikunj is first author of a peer-reviewed paper about adaptive control for human–robot interaction.",
    "#research",
    "paper publication robotics",
  ],
  [
    "Can I try a live demo?",
    "Open AI Code Reviewer to try the deployed app or see how the review pipeline works.",
    "#work/ai-code-reviewer",
    "demo review live",
  ],
  ...profile.projects
    .filter((p) => !p.paperUrl)
    .map((p) => [p.name, p.oneLiner, "#work/" + p.id, p.stack.join(" ")]),
];

export function PortfolioGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  function showGuide() {
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  const [query, setQuery] = useState("");
  const terms =
    query
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.filter(
        (word) =>
          word.length > 1 &&
          !"the is can my his her how has he are does you what who which where when why nikunj kaslikar about did any with me do have for and tell"
            .split(" ")
            .includes(word),
      ) ?? [];
  const matches = terms.length
    ? answers
        .map((entry) => {
          const fields = entry
            .join(" ")
            .toLowerCase()
            .split(/[^a-z0-9]+/);
          return {
            entry,
            score: terms.filter((term) => fields.some((word) => word.startsWith(term))).length,
          };
        })
        .filter((hit) => hit.score)
        .sort((a, b) => b.score - a.score)
        .map((hit) => hit.entry)
        .slice(0, 5)
    : answers.slice(0, 9);
  useEffect(() => {
    function open(e: KeyboardEvent) {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        showGuide();
      }
    }
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);
  return (
    <>
      <button className="guide-button" aria-label="Quick answers" onClick={showGuide}>
        <Search size={16} />
        Quick answers
      </button>
      <dialog
        className="guide"
        aria-label="Portfolio guide"
        ref={dialog}
        onClose={() => setQuery("")}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="dialog-title">
            <h2>
              <BookOpen size={21} />
              Portfolio guide
            </h2>
            <button aria-label="Close guide" onClick={() => dialog.current?.close()}>
              <X size={19} />
            </button>
          </div>
          <input
            type="search"
            aria-label="Search portfolio"
            placeholder="Search skills, projects or availability"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches.length) {
                e.preventDefault();
                dialog.current?.close();
                location.hash = matches[0][2];
              }
            }}
          />
          <div className="guide-results">
            {!matches.length && (
              <p>
                No matching entries.{" "}
                <a href="#contact" onClick={() => dialog.current?.close()}>
                  Ask Nikunj directly ↗
                </a>
              </p>
            )}
            {matches.map(([title, answer, link]) => (
              <a key={title} href={link} onClick={() => dialog.current?.close()}>
                <strong>
                  {title}
                  <ArrowUpRight size={16} />
                </strong>
                <p>{answer}</p>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
