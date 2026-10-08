import Contact from "@/components/Contact";

type Link = { label: string; href: string };

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const EMAIL = "asb.bharath601@gmail.com";

const HIGHLIGHTS = [
  {
    name: "AI analytics platform",
    what: "Plain-English questions over company data",
    proof: "Freelance client project",
    href: "#work",
  },
  {
    name: "Dockwave",
    what: "Document Q&A over a Neo4j knowledge graph",
    proof: "Live at dockwave.vercel.app",
    href: "https://dockwave.vercel.app",
  },
  {
    name: "PhisX",
    what: "Real-time phishing detection in Chrome",
    proof: "56 users on the Chrome Web Store",
    href: "https://chromewebstore.google.com/detail/phisx/jnbmnebokpebcplhgcmgleinlmmplfal",
  },
];

const PROJECTS: { name: string; note: string; blurb: string; stack: string; links: Link[] }[] = [
  {
    name: "AI analytics platform",
    note: "Freelance, private",
    blurb:
      "A natural-language analytics product for a client: business users ask questions about their company data in plain English and get answers back. Client work, so the code and details are private.",
    stack: "Python, FastAPI, LangGraph, Azure OpenAI",
    links: [],
  },
  {
    name: "Dockwave",
    note: "Live",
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
    note: "56 users on the Chrome Web Store",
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
    blurb:
      "A finance assistant that reads credit-card statements from Gmail and lets an LLM choose the right finance tool for each question, so questions don't need a fixed format.",
    stack: "Next.js, Python, LangChain, Gmail API",
    links: [
      { label: "Live site", href: "https://personal-investor-lxkn.vercel.app" },
      { label: "Source", href: "https://github.com/asb601/Personal-Investor" },
    ],
  },
];

const ROLES = [
  {
    title: "Associate Software Engineer",
    org: "NCR Atleos, Hyderabad",
    dates: "Oct 2025 – present",
    bullets: ["Building internal AI and automation tooling on production LLM and retrieval services."],
  },
  {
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
  ["Cloud and frontend", "Azure OpenAI, AWS (EC2, S3), Docker, GitHub Actions, TypeScript, React, Next.js"],
];

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top__inner">
          <a href="#" className="top__name">A Sai Bharath</a>
          <nav className="top__nav" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact" className="btn btn--solid btn--sm">Get in touch</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero__intro">
            <h1 className="hero__name">A Sai Bharath</h1>
            <p className="hero__role">AI Backend Engineer at NCR Atleos, Hyderabad</p>
            <p className="hero__lede">
              I design the backend behind LLM products: pipelines that make
              sense of messy enterprise data, search that finds the right
              source, and agents that only run when a question actually needs
              one.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="textlink" href="https://github.com/asb601" {...EXT}>GitHub</a>
              <a className="textlink" href="https://www.linkedin.com/in/a-sai-bharath/" {...EXT}>LinkedIn</a>
            </div>
            <p className="hero__status">
              <span className="hero__dot" aria-hidden="true" />
              Open to AI backend and LLM platform roles
            </p>
          </div>

          <aside className="highlights" aria-labelledby="highlights-title">
            <h2 id="highlights-title" className="highlights__title">Selected work</h2>
            <ul>
              {HIGHLIGHTS.map((h) => (
                <li key={h.name}>
                  <a href={h.href} {...(h.href.startsWith("#") ? {} : EXT)}>
                    <span className="highlights__name">{h.name}</span>
                    <span className="highlights__what">{h.what}</span>
                    <span className="highlights__proof">{h.proof}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section id="work" className="sec wrap" aria-labelledby="projects-title">
          <h2 id="projects-title" className="sec__title">Projects</h2>
          <div className="rows">
            {PROJECTS.map((p) => (
              <article key={p.name} className="row">
                <div className="row__side">
                  <h3 className="row__title">{p.name}</h3>
                  <p className="row__note">{p.note}</p>
                </div>
                <div className="row__main">
                  <p>{p.blurb}</p>
                  <p className="row__stack">{p.stack}</p>
                  {p.links.length > 0 && <p className="row__links">
                    {p.links.map((l) => (
                      <a key={l.href} className="textlink" href={l.href} {...EXT}>{l.label}</a>
                    ))}
                  </p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="sec wrap" aria-labelledby="exp-title">
          <h2 id="exp-title" className="sec__title">Experience</h2>
          <div className="rows">
            {ROLES.map((r) => (
              <article key={r.title} className="row">
                <div className="row__side">
                  <p className="row__dates">{r.dates}</p>
                </div>
                <div className="row__main">
                  <h3 className="row__title">{r.title}</h3>
                  <p className="row__note">{r.org}</p>
                  <ul className="row__list">
                    {r.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec wrap" aria-labelledby="skills-title">
          <h2 id="skills-title" className="sec__title">Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Contact />
      </main>

      <footer className="foot wrap">
        <span>© {new Date().getFullYear()} A Sai Bharath</span>
        <span>
          <a className="textlink" href="https://github.com/asb601" {...EXT}>GitHub</a>
          <a className="textlink" href="https://www.linkedin.com/in/a-sai-bharath/" {...EXT}>LinkedIn</a>
        </span>
      </footer>
    </>
  );
}
