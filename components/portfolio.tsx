"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Github,
  Linkedin,
  List,
  Mail,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Availability, Services, services } from "./services";
import { Journey, ActivityPanel, PortfolioGuide } from "./profile-extras";
import { CasePanel, ProjectStrip, studies } from "./case-studies";
import { Visual } from "./visual";
import { SkillsTagSphere } from "./skills-tag-sphere";

const sections = ["Home", "Services", "Work", "Research", "About", "Contact"];
const links = sections.map((s) => "#" + s.toLowerCase());
const { contact, projects } = profile;
const work = projects.filter((p) => !p.paperUrl);
const paper = projects.find((p) => p.paperUrl)!;
const cal = process.env.NEXT_PUBLIC_CAL_LINK || profile.bookingUrl;
const booking = cal.startsWith("http") ? cal : "https://cal.com/" + cal;
const number = (i: number) => String(i + 1).padStart(2, "0");
const external = { target: "_blank", rel: "noopener noreferrer" };

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Nikunj Kaslikar home">
      <svg viewBox="0 0 68 38" width="60" fill="currentColor" aria-hidden="true">
        <path d="M0 35 8 3h7l12 19 5-19h8l-8 32h-7L13 16 8 35zM37 35l4-16L58 3h10L50 20l11 15H51L42 22l3 2-3 11z" />
      </svg>
    </a>
  );
}

function Home() {
  return (
    <>
      <p className="status">Open to projects & internships</p>
      <h1 className="name">
        Nikunj
        <br />
        Kaslikar<span>.</span>
      </h1>
      <p className="role">{profile.title}</p>
      <p className="intro">{profile.focus}</p>
      <div className="actions">
        <a className="button primary" href="#work">
          Explore work <ArrowRight />
        </a>
        <a className="button" href="#services">
          Services <ArrowUpRight />
        </a>
      </div>
      <div className="home-facts">
        <a href="#work">
          <strong>{work.length}</strong>Projects
        </a>
        <a href="#research">
          <strong>{projects.filter((p) => p.paperUrl).length}</strong>Published paper
        </a>
        <a href="#contact">
          <strong>24h</strong>Reply window
        </a>
      </div>
    </>
  );
}

function Work({ projectId }: { projectId?: string }) {
  const index = Math.max(
    0,
    work.findIndex((p) => p.id === projectId),
  );
  const setIndex = (i: number) => {
    window.location.hash = "work/" + work[i].id;
  };
  const dialog = useRef<HTMLDialogElement>(null);
  const project = work[index];
  const study = studies[project.id];
  return (
    <>
      <div className="work-head">
        <p className="eyebrow">
          Work &nbsp; / &nbsp; {number(index)} of {work.length}
        </p>
        <button className="all" onClick={() => dialog.current?.showModal()}>
          <List size={17} /> All projects
        </button>
      </div>
      <div key={index} className="project" aria-live="polite">
        <h1>{project.name}</h1>
        {study && <p className="challenge">{study.challenge}</p>}
        <p className="body-copy">{project.oneLiner}</p>
        <ul className="stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
          {project.status === "In progress" && <li className="project-status">{project.status}</li>}
        </ul>
      </div>
      <div className="actions project-actions">
        {project.liveUrl && (
          <a className="button primary" href={project.liveUrl} {...external}>
            Live demo <ArrowUpRight />
          </a>
        )}
        {project.repoUrl ? (
          <a
            className={project.liveUrl ? "button" : "button primary"}
            href={project.repoUrl}
            {...external}
          >
            {project.liveUrl ? "Code" : "Repository"} <ArrowUpRight />
          </a>
        ) : (
          <a className="button primary" href="#contact">
            Ask about it <ArrowRight />
          </a>
        )}
        <div className="controls">
          <button
            aria-label="Previous project"
            onClick={() => setIndex((index + work.length - 1) % work.length)}
          >
            <ChevronLeft />
          </button>
          <button aria-label="Next project" onClick={() => setIndex((index + 1) % work.length)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="All projects"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="directory">
          <div className="dialog-title">
            <h2>All projects</h2>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {work.map((item, i) => (
            <button
              className="project-link"
              key={item.id}
              aria-current={i === index}
              onClick={() => {
                setIndex(i);
                dialog.current?.close();
              }}
            >
              <span>{number(i)}</span>
              {item.name}
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}

function Research() {
  return (
    <>
      <p className="eyebrow">Robotics &nbsp; / &nbsp; First author</p>
      <h1>
        Human–robot
        <br />
        interaction<span>.</span>
      </h1>
      <p className="body-copy">
        How should a robot respond when a person changes direction mid-task? My co-authors and I
        combined vision, force and voice signals so a robot could adjust its motion and force in
        real time.
      </p>
      <p className="finding">
        Our paper reports over <strong>96% interaction accuracy</strong> in the study’s test
        scenarios.
      </p>
      <p className="citation">
        IJIREEICE &nbsp; · &nbsp; Vol. 13, Issue 10 &nbsp; · &nbsp; Oct 2025
      </p>
      <div className="actions">
        <a className="button primary" href={paper.paperUrl} {...external}>
          Read PDF <ArrowUpRight />
        </a>
        <a className="button" href={paper.liveUrl} {...external}>
          Publication <ArrowUpRight />
        </a>
      </div>
    </>
  );
}

const strengths = [
  {
    name: "Full-stack apps",
    detail: "Build a storefront with AI search, checkout and separate tools for delivery staff.",
    project: "freshmart",
  },
  {
    name: "Real-time backends",
    detail: "Combine live feeds into a map that updates as new vessel positions arrive.",
    project: "ship-tracker",
  },
  {
    name: "Applied machine learning",
    detail: "Compare CPU and GPU performance to choose a model for a laptop.",
    project: "ai-benchmarking",
  },
];

function About() {
  const [panel, setPanel] = useState(0);
  const { education, credentials, languages } = profile;
  return (
    <>
      <p className="eyebrow">
        B.Tech &nbsp; / &nbsp; {education.startYear} – {education.graduationYear}
      </p>
      <h1>
        Hi, I’m Nikunj<span>.</span>
      </h1>
      <p className="body-copy">
        I build full-stack applications and study computer science at {education.institution},{" "}
        {education.campus}. I specialise in AI and machine learning and graduate in{" "}
        {education.graduationYear}.
      </p>
      <button
        className="tech-jump"
        onClick={() => {
          const stack = document.querySelector<HTMLElement>(".tech-stack");
          stack?.focus({ preventScroll: true });
          stack?.scrollIntoView({ block: "center" });
        }}
      >
        Explore my 3D tech stack <ArrowDown size={15} />
      </button>
      <div className="profile-menu" role="group" aria-label="About me">
        {["Services", "What I can build", "Background", "GitHub"].map((title, i) => (
          <button key={title} aria-pressed={i === panel} onClick={() => setPanel(i)}>
            {title}
          </button>
        ))}
      </div>
      {panel === 0 ? (
        <div className="services">
          <ul>
            {services.map(({ icon: Icon, title, description, id }) => (
              <li key={id}>
                <a href={"#services/" + id}>
                  <Icon size={21} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a className="service-contact" href="#contact">
            Discuss your project <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      ) : panel === 1 ? (
        <div className="strengths">
          {strengths.map((item) => (
            <a key={item.project} href={"#work/" + item.project}>
              <div>
                <strong>{item.name}</strong>
                <p>{item.detail}</p>
              </div>
              <ArrowUpRight size={19} />
            </a>
          ))}
        </div>
      ) : panel === 3 ? (
        <ActivityPanel />
      ) : (
        <div className="credentials">
          <Journey />
          <h2>Course certificates</h2>
          {credentials.map((c) => (
            <div key={c.subject}>
              <strong>{c.subject}</strong>
              <span>
                {c.issuer} · {c.date}
              </span>
            </div>
          ))}
          <h2>Languages</h2>
          <p>{languages.join(" · ")}</p>
          <a href={contact.linkedin} {...external}>
            View LinkedIn <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </>
  );
}

function Contact({ projectId }: { projectId?: string }) {
  const service = services.find((s) => s.id === projectId);
  const draft =
    "mailto:" +
    contact.email +
    "?subject=" +
    encodeURIComponent(service?.title || "Project enquiry") +
    "&body=" +
    encodeURIComponent(
      "Hi Nikunj,\n\nI’d like to discuss " +
        (service?.title.toLowerCase() || "a project") +
        ".\n\nWhat I need help with\n\nWhat I’m using today\n\nMy target date\n\n",
    );

  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => setMessage(""), 2400);
    return () => clearTimeout(id);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address to copy it manually");
    }
  }
  return (
    <>
      <p className="status">Open to projects & internships</p>
      <h1>
        Let’s talk<span>.</span>
      </h1>
      {service && (
        <a className="chosen-service" href={"#services/" + service.id}>
          {service.title} <ArrowUpRight size={16} />
        </a>
      )}
      <p className="body-copy">
        Tell me what you want to {service ? "achieve" : "build or automate"}, which tools you use
        and when you need it. I’ll confirm the scope and give you a delivery estimate before we
        start.
      </p>
      <Availability />
      <div className="email">
        <a href={"mailto:" + contact.email}>{contact.email}</a>
        <button aria-label="Copy email address" onClick={copy}>
          {message === "Email copied" ? <Check size={17} /> : <Copy size={17} />}
        </button>
        <small role="status">{message}</small>
      </div>
      <div className="actions">
        <a className="button primary" href={booking} {...external}>
          Book a call <ArrowUpRight />
        </a>
        <a className="button" href={draft}>
          Email a brief <Mail />
        </a>
      </div>
      <p className="hours">Also open to full-stack, backend and AI/ML internships.</p>
    </>
  );
}

const views = [Home, Services, Work, Research, About, Contact];

export function Portfolio() {
  const [index, setIndex] = useState(0);
  const [projectId, setProjectId] = useState("");
  useEffect(() => {
    const readHash = () => {
      const [hash, id] = window.location.hash.toLowerCase().split("/");
      setProjectId(id ?? "");
      const i = links.indexOf(hash === "#gap" ? "#about" : hash === "#book" ? "#contact" : hash);
      setIndex(Math.max(i, 0));
      if (hash === "#services" && id && document.querySelector(".service-page")) {
        if (matchMedia("(max-width: 760px)").matches)
          requestAnimationFrame(() =>
            document.querySelector(".sample")?.scrollIntoView({ block: "nearest" }),
          );
      } else if (hash !== "#work" || !id || !document.querySelector(".project"))
        window.scrollTo(0, 0);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);
  const View = views[index];
  const activeId = work.find((item) => item.id === projectId)?.id ?? work[0].id;
  const featured = View === Work && studies[activeId];
  const prev = (index + sections.length - 1) % sections.length;
  const next = (index + 1) % sections.length;

  return (
    <div className="portfolio" data-page={sections[index].toLowerCase()}>
      <div className="sky" aria-hidden="true">
        <div className="grid-lines" />
      </div>
      <header>
        <Logo />
        <nav aria-label="Portfolio sections">
          {sections.map((s, i) => (
            <a key={s} href={links[i]} aria-current={index === i ? "page" : undefined}>
              {s}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <PortfolioGuide />
          <a className="resume button" href={contact.resumeUrl} {...external}>
            Résumé <ArrowUpRight />
          </a>
        </div>
      </header>
      <main className={featured ? "work-layout" : undefined}>
        <section key={index} className="copy" aria-label={sections[index]} aria-live="polite">
          <View projectId={projectId} />
        </section>
        {featured ? (
          <>
            <CasePanel key={activeId} id={activeId} />
            <ProjectStrip id={activeId} />
          </>
        ) : View === About ? (
          <SkillsTagSphere />
        ) : View === Services ? null : (
          <Visual index={Math.max(0, index - 1)} />
        )}
      </main>
      <footer>
        <div className="socials">
          <a aria-label="GitHub" href={contact.github} {...external}>
            <Github />
          </a>
          <a aria-label="LinkedIn" href={contact.linkedin} {...external}>
            <Linkedin />
          </a>
          <a aria-label="Email" href={"mailto:" + contact.email}>
            <Mail />
          </a>
        </div>
        <div className="pages">
          <div className="count">
            <span>{number(index)}</span>
            <div>
              <i style={{ width: ((index + 1) * 100) / sections.length + "%" }} />
            </div>
            {number(sections.length - 1)}
          </div>
          <div className="controls">
            <a href={links[prev]} aria-label={"Previous section, " + sections[prev]}>
              <ArrowLeft />
            </a>
            <a href={links[next]} aria-label={"Next section, " + sections[next]}>
              <ArrowRight />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
