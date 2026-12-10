import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent, ReactNode } from "react";
import { content, formEndpoint } from "./data";
import type { Content, Lang, Project } from "./data";
import { useActiveSection, useReveal, useTyping } from "./hooks";

const SECTION_IDS = ["home", "about", "projects", "skills", "contact"] as const;
const STORAGE_KEY = "portfolio-lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* storage unavailable */
  }
  return "en";
}

/* ───────────── Background: spotlight that follows the cursor ───────────── */
function Spotlight() {
  useEffect(() => {
    const move = (e: globalThis.MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div className="aurora" aria-hidden />
      <div className="grid-bg" aria-hidden />
      <div className="spotlight" aria-hidden />
    </>
  );
}

/* ───────────── Navigation + language toggle ───────────── */
function Nav({ t, lang, onLang }: { t: Content; lang: Lang; onLang: (l: Lang) => void }) {
  const ids = useMemo(() => [...SECTION_IDS], []);
  const active = useActiveSection(ids);
  return (
    <header className="nav">
      <a href="#home" className="logo" aria-label={t.ui.nav.home}>
        <span>✦</span> {t.profile.name.split(" ")[0]}
      </a>
      <nav>
        {SECTION_IDS.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
            {t.ui.nav[id]}
          </a>
        ))}
      </nav>
      <div className="lang" role="group" aria-label={t.ui.langLabel}>
        {(["en", "es"] as const).map((l) => (
          <button key={l} className={lang === l ? "on" : ""} aria-pressed={lang === l} onClick={() => onLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}

/* ───────────── Hero with terminal ───────────── */
function Hero({ t }: { t: Content }) {
  const typed = useTyping(t.profile.typedLines);
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <span className="badge">
          <i className="pulse" /> {t.profile.available}
        </span>
        <h1>
          {t.ui.greeting} <span className="gradient">{t.profile.name}</span>
        </h1>
        <h2>{t.profile.role}</h2>
        <p className="typed">
          {typed}
          <b className="caret" />
        </p>
        <div className="cta">
          <a className="btn primary" href="#projects">
            {t.ui.viewProjects}
          </a>
          <a className="btn ghost" href="#contact">
            {t.ui.contactMe}
          </a>
        </div>
      </div>

      <div className="terminal" aria-hidden>
        <div className="terminal-bar">
          <i /> <i /> <i />
          <span>developer.ts</span>
        </div>
        <pre>
          <code>
            <span className="k">const</span> <span className="v">developer</span>
            {": "}
            <span className="t">Developer</span> {"= {"}
            {"\n  "}name: <span className="s">"{t.profile.name}"</span>,
            {"\n  "}role: <span className="s">"Software Developer"</span>,
            {"\n  "}stack: [<span className="s">"React"</span>, <span className="s">"TypeScript"</span>,
            {"\n          "}
            <span className="s">"Node"</span>],
            {"\n  "}learning: <span className="k">true</span>,
            {"\n  "}openToWork: <span className="k">true</span>,{"\n};"}
          </code>
        </pre>
      </div>
    </section>
  );
}

/* ───────────── Scroll-in animation wrapper ───────────── */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <h3 className="section-title">
      <span>{index}</span> {title}
    </h3>
  );
}

/* ───────────── About ───────────── */
function About({ t }: { t: Content }) {
  return (
    <section id="about">
      <Reveal>
        <SectionTitle index="01" title={t.ui.aboutTitle} />
      </Reveal>
      <div className="about">
        <Reveal className="about-text">
          {t.profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="card edu">
          <small>{t.ui.education}</small>
          <strong>{t.education.degree}</strong>
          <span>{t.education.school}</span>
          <em>{t.education.period}</em>
          <hr />
          <small>{t.ui.location}</small>
          <span>{t.profile.location}</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Project card with 3D tilt ───────────── */
function ProjectCard({ project, index, t }: { project: Project; index: number; t: Content }) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Reveal delay={index * 120}>
      <article
        ref={ref}
        className="project"
        style={{ "--accent": project.accent } as CSSProperties}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="glow" aria-hidden />
        <header>
          <span className="num">0{index + 1}</span>
          <div className="links">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer">
                {t.ui.code}
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer">
                {t.ui.demo}
              </a>
            )}
          </div>
        </header>
        <h4>{project.title}</h4>
        <p className="tagline">{project.tagline}</p>
        <p>{project.description}</p>
        {project.note && <p className="note">{project.note}</p>}
        <ul>
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="chips">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Projects({ t }: { t: Content }) {
  return (
    <section id="projects">
      <Reveal>
        <SectionTitle index="02" title={t.ui.projectsTitle} />
      </Reveal>
      <div className="projects">
        {t.projects.map((p, i) => (
          <ProjectCard key={p.demo ?? p.title} project={p} index={i} t={t} />
        ))}
      </div>
    </section>
  );
}

/* ───────────── Skills ───────────── */
function Skills({ t }: { t: Content }) {
  const all = t.skills.flatMap((s) => s.items);
  const loop = [...all, ...all];
  return (
    <section id="skills">
      <Reveal>
        <SectionTitle index="03" title={t.ui.skillsTitle} />
      </Reveal>
      <div className="skill-groups">
        {t.skills.map((g, i) => (
          <Reveal key={i} delay={i * 100} className="card">
            <small>{g.group}</small>
            <div className="chips">
              {g.items.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
      <div className="marquee" aria-hidden>
        <div className="track">
          {loop.map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contact ───────────── */
type Status = "idle" | "sending" | "sent" | "error";

function Contact({ t }: { t: Content }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${t.profile.email}`;
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // honeypot: bots fill this hidden field

    // No form service configured yet: fall back to the visitor's email app.
    if (!formEndpoint) {
      const name = String(data.get("name") ?? "");
      const email = String(data.get("email") ?? "");
      const message = String(data.get("message") ?? "");
      const subject = encodeURIComponent(`Portfolio contact: ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${t.profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <Reveal>
        <SectionTitle index="04" title={t.ui.contactTitle} />
        <h2 className="big">
          {t.ui.contactBefore}
          <span className="gradient">{t.ui.contactGradient}</span>
          {t.ui.contactAfter}
        </h2>
        <p className="muted">{t.ui.contactText}</p>

        <form className="form card" onSubmit={onSubmit}>
          <div className="row">
            <label>
              <span>{t.ui.formName}</span>
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              <span>{t.ui.formEmail}</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
          </div>
          <label>
            <span>{t.ui.formMessage}</span>
            <textarea name="message" rows={5} required />
          </label>
          <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
          <button className="btn primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.ui.formSending : t.ui.formSend}
          </button>
          <p className={`status ${status}`} role="status" aria-live="polite">
            {status === "sent" && t.ui.formSuccess}
            {status === "error" && t.ui.formError}
          </p>
        </form>

        <p className="or">{t.ui.formOr}</p>
        <div className="cta">
          <button className="btn ghost" onClick={copy}>
            {copied ? t.ui.copied : t.profile.email}
          </button>
        </div>
      </Reveal>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  return (
    <>
      <Spotlight />
      <Nav t={t} lang={lang} onLang={setLang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <footer>
        © {new Date().getFullYear()} {t.profile.name} · {t.ui.footer}
      </footer>
    </>
  );
}