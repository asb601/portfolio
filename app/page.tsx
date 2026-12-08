import Contact from "@/components/Contact";
import ThemeToggle from "@/components/ThemeToggle";

type Link = { label: string; href: string };

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const EMAIL = "asb.bharath601@gmail.com";

const PROJECTS: { name: string; note: string; live?: boolean; outcome: string; blurb: string; stack: string; links: Link[] }[] = [
  {
    name: "AI analytics platform",
    note: "Freelance, private",
    outcome: "Business users get answers without writing SQL.",
    blurb:
      "A natural-language analytics product for a client: business users ask questions about their company data in plain English and get answers back. Client work, so the code and details are private.",
    stack: "Python, FastAPI, LangGraph, Azure OpenAI",
    links: [],
  },
  {
    name: "Dockwave",
    note: "Live",
    live: true,
    outcome: "Answers that follow links between documents, not just similar text.",
    blurb:
      "Document Q&A across a whole workspace. Entities are extracted into a Neo4j knowledge graph so answers can follow connections between documents that vector search alone misses. Several retrieval passes are graded and the most confident answer wins.",
    stack: "Next.js, FastAPI, LangChain, Neo4j, PostgreSQL, Azure OpenAI, S3",
    links: [
      { label: "Live site", href: "https://dockwave.vercel.app" },
      { label: "Source", href: "https://github.com/asb601/Dockwave" },
    ],
  },
  {
    name: "PhisX",
    note: "On the Chrome Web Store",
    live: true,
    outcome: "56 users, with a model at 95%+ accuracy.",
    blurb:
      "A Chrome extension that flags phishing pages while you browse, backed by an ML model with 95%+ accuracy served from a REST API on EC2.",
    stack: "Python, Flask, React, AWS EC2, Docker",
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/phisx/jnbmnebokpebcplhgcmgleinlmmplfal",
      },
    ],
  },
  {
    name: "Personal Investor",
    note: "In development",
    outcome: "Any finance question, no fixed format.",
    blurb:
      "A finance assistant that reads credit-card statements from Gmail and lets an LLM choose the right finance tool for each question, so questions don't need a fixed format.",
    stack: "Next.js, Python, LangChain, Gmail API",
    links: [
      { label: "Live site", href: "https://personal-investor-lxkn.vercel.app" },
      { label: "Source", href: "https://github.com/asb601/Personal-Investor" },
    ],
  },
];

const ROLES: { badge: string; title: string; org: string; dates: string; bullets: string[] }[] = [
  {
    badge: "SE",
    title: "Associate Software Engineer",
    org: "NCR Atleos, Hyderabad",
    dates: "Oct 2025 – present",
    bullets: ["Building internal AI and automation tooling on production LLM and retrieval services."],
  },
  {
    badge: "IN",
    title: "Software Developer Intern",
    org: "NCR Atleos, Hyderabad",
    dates: "Feb 2025 – Oct 2025",
    bullets: [
      "Built a Graph RAG pipeline (LangChain + Neo4j) for multi-step Q&A over internal knowledge bases.",
      "Built LLM services on Azure OpenAI with prompt pipelines, retrieval validation and failure handling.",
      "Set up GitHub Actions CI/CD that removed manual deploy steps and kept dev and staging in sync.",
    ],
  },
];

const SKILLS: [string, string][] = [
  ["Retrieval and agents", "RAG, hybrid search (BM25 + HNSW), RRF reranking, Graph RAG, tool calling, evaluation and guardrails"],
  ["Backend", "Python, FastAPI (async), LangGraph, LangChain, Celery, Redis, Pydantic, SQLAlchemy"],
  ["Data", "PostgreSQL + pgvector, OpenSearch, Neo4j, MongoDB, DuckDB, DataFusion, Parquet"],
  ["Cloud and frontend", "Azure OpenAI, AWS EC2, AWS S3, Docker, GitHub Actions, TypeScript, React, Next.js"],
];

const STATS: [string, string][] = [
  ["56", "users of PhisX on the Chrome Web Store"],
  ["95%+", "accuracy of the PhisX phishing model"],
  ["3", "projects you can try live"],
  ["2025", "building production LLM services at NCR Atleos"],
];

const STEPS: [string, string][] = [
  ["Retrieve", "BM25 + HNSW hybrid search"],
  ["Rerank", "reciprocal rank fusion"],
  ["Reason", "LLM with tool calling"],
  ["Verify", "evaluation and guardrails"],
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top__inner">
          <a href="#" className="top__brand">
            <span className="top__mark" aria-hidden="true">B</span>
            <span className="top__name">A Sai Bharath<small>AI Backend Engineer</small></span>
          </a>
          <nav className="top__nav" aria-label="Sections">
            <a href="#work"><span>01</span>Work</a>
            <a href="#experience"><span>02</span>Experience</a>
            <a href="#skills"><span>03</span>Skills</a>
            <ThemeToggle />
            <a href="#contact" className="btn btn--solid">Let&apos;s talk</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero wrap">
          <div>
            <p className="hero__status"><span className="dot" aria-hidden="true" />Open to AI backend and LLM platform roles</p>
            <h1 className="hero__title serif">I build the <em>backend</em> behind LLM products.</h1>
            <p className="hero__lede">
              AI Backend Engineer at NCR Atleos, Hyderabad. Pipelines that make
              sense of messy enterprise data, search that finds the right source,
              and agents that only run when a question actually needs one.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">Explore my work</a>
              <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="textlink" href="https://github.com/asb601" {...EXT}>GitHub</a>
              <a className="textlink" href="https://www.linkedin.com/in/a-sai-bharath/" {...EXT}>LinkedIn</a>
            </div>
          </div>

          <figure className="term" aria-label="How a question moves through a retrieval pipeline I build">
            <div className="term__bar" aria-hidden="true">
              <i /><i /><i /><span>retrieval_pipeline.py</span><span className="term__live">● ready</span>
            </div>
            <div className="term__body">
              <p className="term__q"><b>&gt;</b> &quot;Which invoices are overdue for our top vendors?&quot;</p>
              <ol className="steps">
                {STEPS.map(([step, how], i) => (
                  <li key={step} style={{ "--i": i } as React.CSSProperties}>
                    <span>{pad(i)}</span>
                    <div><strong>{step}</strong><small>{how}</small></div>
                  </li>
                ))}
              </ol>
              <figcaption className="term__foot">An illustration of the pipeline shape, not live output.</figcaption>
            </div>
          </figure>
        </section>

        <dl className="stats wrap">
          {STATS.map(([n, what]) => (
            <div key={what}><dt>{n}</dt><dd>{what}</dd></div>
          ))}
        </dl>

        <section id="work" className="sec wrap" aria-labelledby="work-title">
          <div className="sec__head">
            <div>
              <p className="label">01 · Selected work</p>
              <h2 id="work-title" className="sec__title serif">Things I&apos;ve <em>shipped</em></h2>
            </div>
            <p className="sec__note">Retrieval, knowledge graphs and agents, built for real users.</p>
          </div>
          <div className="cards">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className="card">
                <div className="card__top">
                  <span className="label">{pad(i)}</span>
                  <span className={p.live ? "pill pill--live" : "pill"}>{p.note}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <ul className="tags" aria-label="Stack">
                  {p.stack.split(", ").map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="card__outcome"><b>Outcome</b>{p.outcome}</p>
                {p.links.length > 0 && (
                  <p className="card__links">
                    {p.links.map((l) => (
                      <a key={l.href} className="textlink" href={l.href} {...EXT}>{l.label} ↗</a>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="sec wrap" aria-labelledby="exp-title">
          <div className="sec__head">
            <div>
              <p className="label">02 · The journey</p>
              <h2 id="exp-title" className="sec__title serif">Where I&apos;ve <em>worked</em></h2>
            </div>
          </div>
          <ol className="timeline">
            {ROLES.map((r) => (
              <li key={r.title}>
                <span className="timeline__badge" aria-hidden="true">{r.badge}</span>
                <h3>{r.title}</h3>
                <p className="timeline__meta"><span>{r.org}</span><span>{r.dates}</span></p>
                <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="sec wrap" aria-labelledby="skills-title">
          <div className="sec__head">
            <div>
              <p className="label">03 · What I do</p>
              <h2 id="skills-title" className="sec__title serif">The <em>toolkit</em></h2>
            </div>
          </div>
          <div className="skills">
            {SKILLS.map(([area, tools], i) => (
              <article key={area} className="skill">
                <p className="label">{pad(i)}</p>
                <h3>{area}</h3>
                <ul className="tags">{tools.split(", ").map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>

      <footer className="foot wrap">
        <span>© {new Date().getFullYear()} A Sai Bharath</span>
        <nav aria-label="Elsewhere">
          <a className="textlink" href="https://github.com/asb601" {...EXT}>GitHub</a>
          <a className="textlink" href="https://www.linkedin.com/in/a-sai-bharath/" {...EXT}>LinkedIn</a>
          <a className="textlink" href="#">Back to top ↑</a>
        </nav>
      </footer>
    </>
  );
}
