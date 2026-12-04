import { useEffect, useRef, useState } from "react";
import CaseStudy from "./CaseStudy";
import { publicAsset } from "./publicAsset";

const email = "islamerkale@gmail.com";
export type Project = {
  name: string;
  subtitle: string;
  category: string;
  tags: string[];
  image: string;
  color: string;
  type: string;
  page: string;
  description: string;
  tools: string;
  url?: string;
  cover?: boolean;
  sectors: string[];
};

const projects: Project[] = [
  {
    name: "Moon Life Labs",
    subtitle: "Turning complex research into a clear digital experience.",
    category: "Web design",
    tags: ["Web design", "UX/UI design", "Development"],
    image: "covers/moonlifelabs-cover.jpg",
    color: "blue",
    type: "Research platform · E-commerce",
    page: "moonlifelabs",
    sectors: ["E-commerce", "Health & wellness"],
    description:
      "A dark, research-led digital platform for a peptide catalog, batch verification, educational content, wholesale enquiries, and a reconstitution calculator.",
    tools: "UX/UI Design · Wireframing · Web Development",
    url: "https://moonlifelabs.com/",
    cover: true,
  },
  {
    name: "Private Plates",
    subtitle: "A refined experience, from screen to table.",
    category: "Web design",
    tags: ["Web design", "Development"],
    image: "covers/privateplates-cover.jpg",
    color: "sand",
    type: "Hospitality · Web experience",
    page: "privateplates",
    sectors: ["Hospitality"],
    description:
      "A considered digital home for a private chef in Vancouver. An elegant, responsive website that brings the dining experience to life and makes discovering the chef’s services effortless.",
    tools: "UX/UI Design · HTML · CSS · JavaScript",
    url: "https://www.privateplates.ca",
    cover: true,
  },
  {
    name: "Jumper Zhang",
    subtitle: "Bringing haute couture into the digital world.",
    category: "Web design",
    tags: ["Web design", "UX/UI design"],
    image: "covers/jumperzhang-cover.jpg",
    color: "peach",
    type: "Fashion · E-commerce",
    page: "jumperzhang",
    sectors: ["E-commerce", "Fashion"],
    description:
      "An e-commerce experience for a haute couture brand. A balance of expressive fashion imagery and intuitive navigation, designed to put the collections at the center of the experience.",
    tools: "UX/UI Design · WordPress · E-commerce",
    url: "https://www.jumperzhang.ca",
    cover: true,
  },
  {
    name: "In Plus One",
    subtitle: "Helping restaurants work a little smarter.",
    category: "UX/UI design",
    tags: ["UX/UI design", "Development"],
    image: "covers/inplus-cover.jpg",
    color: "blue",
    type: "Restaurant technology · SaaS",
    page: "inplus",
    sectors: ["SaaS"],
    description:
      "A B2B SaaS project built around the needs of restaurants. Connecting user-centered interface design with front-end and back-end development to create a practical digital experience.",
    tools: "UX/UI Design · PHP · SQL · HTML/CSS/JS",
    url: "https://www.inplusone.com",
    cover: true,
  },
  {
    name: "Livolab",
    subtitle: "A fresh perspective on health and movement.",
    category: "Web design",
    tags: ["Web design", "Development"],
    image: "covers/livolab-cover.jpg",
    color: "olive",
    type: "Health & wellness · Landing page",
    page: "livolab",
    sectors: ["Health & wellness"],
    description:
      "A bold, visually led landing page for a health and wellness brand. Designed and developed with a focus on responsive layouts, clear content, and a distinctive visual presence.",
    tools: "Web Design · HTML · CSS · JavaScript",
    cover: true,
  },
  {
    name: "Hans’ Garden",
    subtitle: "Good food deserves a great digital home.",
    category: "Web design",
    tags: ["Web design"],
    image: "covers/hansgarden-cover.jpg",
    color: "sand",
    type: "Food · E-commerce",
    page: "hansgarden",
    sectors: ["E-commerce"],
    description:
      "An inviting e-commerce experience for a food brand, combining warm visuals with clear product discovery and a responsive WordPress storefront.",
    tools: "Web Design · WordPress · E-commerce",
    cover: true,
  },
  {
    name: "VR Funtastic World",
    subtitle: "A playful gateway into immersive adventures.",
    category: "Web design",
    tags: ["Web design", "UX/UI design", "Development"],
    image: "covers/vrfuntastic-cover.jpg",
    color: "blue",
    type: "Entertainment · Booking website",
    page: "vrfuntastic",
    sectors: ["Entertainment"],
    description:
      "A high-energy entertainment website designed to help visitors discover virtual reality experiences, understand each adventure, and move quickly toward booking.",
    tools: "UX/UI Design · Responsive Web Design · Development",
    url: "https://vrfuntasticworld.com/",
    cover: true,
  },
  {
    name: "OAK",
    subtitle: "Designed for the spirit of the outdoors.",
    category: "UX/UI design",
    tags: ["UX/UI design"],
    image: "oak.jpg",
    color: "olive",
    type: "Concept · E-commerce",
    page: "oak",
    sectors: ["E-commerce", "Concept"],
    description:
      "A self-initiated e-commerce design exploration for an outdoor brand, focused on visual identity, product discovery, and a cohesive shopping experience.",
    tools: "UX/UI Design · Figma · Concept project",
  },
  {
    name: "DC Ticket",
    subtitle: "A simpler way to manage parking tickets.",
    category: "UX/UI design",
    tags: ["UX/UI design"],
    image: "dc.jpg",
    color: "blue",
    type: "Concept · Government services",
    page: "dcticket",
    sectors: ["Mobile app", "Concept"],
    description:
      "A mobile app concept that brings finding, contesting, and paying Washington DC parking tickets into one clear, guided experience.",
    tools: "UX/UI Design · Figma · Mobile app",
  },
];

function Arrow({ diagonal = false, className = "" }: { diagonal?: boolean; className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}
function Star({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
      <path d="m17 0 6 0 1 13 10-8 4 5-11 8 13 3-1 6-13-3 5 12-6 3-5-13-6 12-5-3 6-11-13 2-1-6 14-2L4 10l4-5 10 9z" />
    </svg>
  );
}

function Sculpture() {
  return (
    <div className="hero-art" aria-label="Abstract orange flower sculpture">
      <div className="art-top">
        <span>CURIOUS MIND. CREATIVE SOUL.</span>
        <span>© IE—26</span>
      </div>
      <div className="art-grid" />
      <svg className="sculpture" viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <defs>
          <linearGradient
            id="petal"
            x1="205"
            y1="80"
            x2="290"
            y2="245"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ffe0ad" />
            <stop offset=".25" stopColor="#f9ad65" />
            <stop offset=".56" stopColor="#e77832" />
            <stop offset=".82" stopColor="#b84618" />
            <stop offset="1" stopColor="#78300e" />
          </linearGradient>
          <linearGradient
            id="edge"
            x1="225"
            y1="100"
            x2="270"
            y2="250"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fff0d4" />
            <stop offset="1" stopColor="#ed8b48" />
          </linearGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="14" stdDeviation="9" floodColor="#85401c" floodOpacity=".23" />
          </filter>
        </defs>
        <g filter="url(#shadow)">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45} 250 250)`}>
              <path
                d="M250 256C227 235 194 179 199 121c2-32 20-60 47-60 33 0 51 25 49 58-4 58-32 114-45 137Z"
                fill="url(#petal)"
              />
              <path
                d="M246 64c-14 42-9 133 4 190"
                stroke="url(#edge)"
                strokeWidth="1.6"
                opacity=".65"
              />
              {[0, 1, 2, 3].map((n) => (
                <path
                  key={n}
                  d={`M${215 + n * 6} ${85 - n * 3}Q${202 + n * 9} 165 250 253`}
                  stroke="#ffe6bd"
                  opacity=".14"
                  strokeWidth="1"
                />
              ))}
            </g>
          ))}
        </g>
        <circle cx="250" cy="250" r="10" fill="#9d4018" />
      </svg>
      <span className="art-coordinate">49°16′ N &nbsp; 123°07′ W</span>
      <span className="art-caption">
        Made of curiosity.
        <br />
        Designed with intention.
      </span>
      <div className="floating-note">
        <Star className="mini-star" /> A little less ordinary.
      </div>
    </div>
  );
}

export default function App() {
  const [routeHash, setRouteHash] = useState(() => window.location.hash);
  const [filter, setFilter] = useState("All work");
  const [sector, setSector] = useState("All sectors");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState("Experience");
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filtered = projects.filter(
    (p) =>
      (filter === "All work" || p.tags.includes(filter)) &&
      (sector === "All sectors" || p.sectors.includes(sector)),
  );
  const visible = showAll ? filtered : filtered.slice(0, 4);
  const activeProject = projects.find((project) => routeHash === `#/work/${project.page}`);
  const nextProject = activeProject
    ? projects[(projects.indexOf(activeProject) + 1) % projects.length]
    : projects[0];

  useEffect(() => {
    const onHashChange = () => {
      setRouteHash(window.location.hash);
      setSelected(null);
      setMenuOpen(false);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.name} — Case Study · Islam Erkale`
      : "Islam Erkale — UX/UI Designer";
    if (activeProject || !routeHash || routeHash === "#") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document.getElementById(routeHash.slice(1))?.scrollIntoView();
    }
  }, [activeProject, routeHash]);

  useEffect(() => {
    if (selected) {
      dialogRef.current?.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
    dialogRef.current?.close();
  }, [selected]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <header className="site-header wrap">
        <a href="#" className="wordmark" aria-label="Islam Erkale home">
          islam erkale<span className="logo-dot">®</span>
        </a>
        <nav className={menuOpen ? "navigation open" : "navigation"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work <span>{String(projects.length).padStart(2, "0")}</span>
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href={publicAsset("resume.pdf")} target="_blank" rel="noreferrer">
            Résumé <Arrow diagonal />
          </a>
        </nav>
        <a className="nav-contact" href="#contact">
          Let’s talk <Arrow diagonal />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
          <span>{menuOpen ? "−" : "+"}</span>
        </button>
      </header>

      {activeProject ? (
        <CaseStudy key={activeProject.page} project={activeProject} nextProject={nextProject} />
      ) : (
        <main>
          <section className="hero wrap" aria-labelledby="hero-title">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS
              </div>
              <h1 id="hero-title">
                Thoughtful design.
                <br />
                <span className="serif accent">Meaningful</span>
                <br />
                experiences<span className="accent">.</span>
              </h1>
              <p>
                I’m Islam, a UX/UI designer, SaaS product builder & former
                <br className="desktop-break" /> production engineer. I turn complex operations into
                <br className="desktop-break" /> simple, human digital experiences.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">
                  Explore my work <Arrow diagonal />
                </a>
                <a className="text-link" href="#about">
                  A little about me <span>↗</span>
                </a>
              </div>
              <div className="hero-footnote">
                <span className="location-icon">
                  <svg
                    width="14"
                    height="17"
                    viewBox="0 0 16 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  >
                    <path d="M14 7c0 5-6 11-6 11S2 12 2 7a6 6 0 1 1 12 0Z" />
                    <circle cx="8" cy="7" r="2" />
                  </svg>
                </span>{" "}
                Based in Türkiye <span className="footnote-line" /> Working with teams in Canada & beyond · Designing beyond
                borders
              </div>
            </div>
            <Sculpture />
          </section>

          <div className="expertise-strip">
            <div className="wrap expertise-inner">
              {[
                "USER-CENTERED THINKING",
                "PURPOSEFUL INTERFACES",
                "RESEARCH TO REALITY",
                "DETAILS THAT MATTER",
              ].map((text) => (
                <div key={text}>
                  <Star />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <section className="work-section wrap" id="work">
            <div className="section-kicker">
              <span className="tiny-square" /> SELECTED WORK{" "}
              <span className="section-index">(01—{String(projects.length).padStart(2, "0")})</span>
            </div>
            <div className="section-heading">
              <h2>
                A few things I’ve
                <br />
                put my <span className="serif">mind into.</span>
              </h2>
              <p>
                A mix of strategy, curiosity, and craft.
                <br />
                Always with people at the center.
              </p>
            </div>
            <div className="filter-bar">
              <div className="filter-stack">
                <div className="filter-row">
                  <span className="filter-label">Discipline</span>
                  <div className="filter-list" aria-label="Filter projects by discipline">
                    {["All work", "Web design", "UX/UI design", "Development"].map((item) => (
                      <button
                        key={item}
                        className={`filter ${filter === item ? "active" : ""}`}
                        onClick={() => {
                          setFilter(item);
                          setShowAll(false);
                        }}
                        aria-pressed={filter === item}
                      >
                        {item}
                        {item === "All work" && (
                          <span>{String(projects.length).padStart(2, "0")}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="filter-row">
                  <span className="filter-label">Sector</span>
                  <div className="filter-list" aria-label="Filter projects by sector">
                    {[
                      "All sectors",
                      "E-commerce",
                      "SaaS",
                      "Mobile app",
                      "Hospitality",
                      "Fashion",
                      "Health & wellness",
                      "Entertainment",
                      "Concept",
                    ].map((item) => (
                      <button
                        key={item}
                        className={`filter ${sector === item ? "active" : ""}`}
                        onClick={() => {
                          setSector(item);
                          setShowAll(false);
                        }}
                        aria-pressed={sector === item}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <span className="project-count">
                {String(filtered.length).padStart(2, "0")} projects / a little bit of everything
              </span>
            </div>
            <div className="project-grid">
              {visible.map((project, i) => (
                <button
                  className="project-card"
                  key={project.name}
                  onClick={() => setSelected(project)}
                >
                  <div
                    className={`project-visual ${project.color} project-${project.page} ${project.cover ? "project-cover" : ""}`}
                  >
                    <div className="project-topline">
                      <span>{project.type}</span>
                      <span>
                        {String(projects.indexOf(project) + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>
                    <img
                      src={publicAsset(`images/${project.image}`)}
                      alt={`${project.name} project preview`}
                      loading={i > 1 ? "lazy" : "eager"}
                    />
                    <span className="project-open">
                      <Arrow diagonal />
                    </span>
                    <span className="view-project">
                      View project <Arrow diagonal />
                    </span>
                  </div>
                  <div className="project-info">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.subtitle}</p>
                    </div>
                    <span className="project-category">{project.category}</span>
                  </div>
                </button>
              ))}
            </div>
            {!showAll && filtered.length > 4 && (
              <div className="more-work">
                <button className="button button-outline" onClick={() => setShowAll(true)}>
                  More good things <span>+ {filtered.length - 4}</span>
                </button>
                <span>There’s more where that came from.</span>
              </div>
            )}
          </section>

          <section className="about-section" id="about">
            <div className="wrap about-grid">
              <div className="about-photo">
                <img
                  src={publicAsset("images/islam.jpeg")}
                  alt="Islam Erkale, UX/UI designer"
                  loading="lazy"
                />
                <span className="photo-label">
                  <span className="status-dot" /> THE PERSON BEHIND THE PIXELS
                </span>
                <Star className="photo-star" />
              </div>
              <div className="about-content">
                <div className="section-kicker">
                  <span className="tiny-square" /> A LITTLE ABOUT ME
                </div>
                <h2>
                  Equal parts
                  <br />
                  <span className="serif accent">logic & imagination.</span>
                </h2>
                <p>
                  I’m Islam, a UX/UI designer and product builder with a Textile Engineering degree and a
                  soft spot for thoughtful details.
                </p>
                <p>
                  I started on the factory floor in Türkiye, coordinating shifts of 100+ people and leading
                  30+ Lean and Kaizen improvements. In Canada I moved into digital operations: UX/UI,
                  websites and SEO across six projects at Big Spark Media, and now I’m building IN PLUS ONE,
                  a cloud-based SaaS platform for restaurant chains.
                </p>
                <div className="about-tabs" role="tablist" aria-label="Background">
                  {["Experience", "Education", "My toolkit"].map((tab) => (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={aboutTab === tab}
                      aria-controls="about-panel"
                      id={`tab-${tab.split(" ").pop().toLowerCase()}`}
                      onClick={() => setAboutTab(tab)}
                      className={aboutTab === tab ? "active" : ""}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div
                  id="about-panel"
                  role="tabpanel"
                  aria-labelledby={`tab-${aboutTab.split(" ").pop().toLowerCase()}`}
                  className="about-panel"
                >
                  {aboutTab === "Experience" ? (
                    <>
                      <div>
                        <span>
                          Founder & Product Operations<small>IN PLUS ONE · Canada / International</small>
                        </span>
                        <span>2024—Now</span>
                      </div>
                      <div>
                        <span>
                          Digital Operations<small>Big Spark Media · Canada</small>
                        </span>
                        <span>2024—2026</span>
                      </div>
                      <div>
                        <span>
                          IT & Designer Website Coordinator<small>Vancouver Fashion Week · Canada</small>
                        </span>
                        <span>2024</span>
                      </div>
                      <div>
                        <span>
                          Production Engineer<small>Yeşim Textile · Bursa, Türkiye</small>
                        </span>
                        <span>2019—2021</span>
                      </div>
                    </>
                  ) : aboutTab === "Education" ? (
                    <>
                      <div>
                        <span>
                          Textile Engineering (B.Sc.)<small>Süleyman Demirel University</small>
                        </span>
                        <span>2012—2017</span>
                      </div>
                      <div>
                        <span>
                          Business Communication<small>Greystone College · Canada</small>
                        </span>
                        <span>2021—2022</span>
                      </div>
                      <div>
                        <span>
                          English Language Studies<small>ILSC Language Schools · Canada</small>
                        </span>
                        <span>2021—2022</span>
                      </div>
                      <div>
                        <span>
                          Certifications<small>Lean Six Sigma · ISO 9001:2015 · Google UX Design · Google SEO</small>
                        </span>
                        <span>2024—2026</span>
                      </div>
                    </>
                  ) : (
                    <div className="toolkit">
                      {["Figma","Adobe Creative Tools","HTML / CSS / JS","Supabase & Vercel","AI-assisted development","SQL & Oracle","MS Excel","ERP / CRM systems","UX Research","SEO","Lean & Kaizen","Project coordination"].map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  )}
                </div>
                <a
                  href={publicAsset("resume.pdf")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link resume-link"
                >
                  The full story, on paper <Arrow diagonal />
                </a>
              </div>
            </div>
          </section>

          <section className="contact-section wrap" id="contact">
            <div className="section-kicker">
              <span className="status-dot" /> OPEN TO NEW POSSIBILITIES
            </div>
            <div className="contact-main">
              <h2>
                Have something
                <br />
                <span className="serif">good in mind?</span>
              </h2>
              <a
                href={`mailto:${email}`}
                className="contact-arrow"
                aria-label="Email Islam to start a project"
              >
                <Arrow diagonal />
              </a>
            </div>
            <div className="contact-bottom">
              <p>Let’s turn your next “what if” into something real.</p>
              <button onClick={copyEmail} className="email-button">
                {copied ? "Email copied to clipboard" : email}
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden="true"
                >
                  <rect x="7" y="7" width="10" height="10" rx="1" />
                  <path d="M12 7V3H3v9h4" />
                </svg>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Copied" : "Copy email address"}
                </span>
              </button>
            </div>
          </section>
        </main>
      )}

      <footer className="wrap footer">
        <a href="#" className="wordmark">
          islam erkale<span className="logo-dot">®</span>
        </a>
        <p>Thoughtfully designed. Purposefully made.</p>
        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/islam-erkale-14630b143/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow diagonal />
          </a>
          <a href="https://www.behance.net/islamerkale" target="_blank" rel="noreferrer">
            Behance <Arrow diagonal />
          </a>
          <a href="https://github.com/islamerkale" target="_blank" rel="noreferrer">
            GitHub <Arrow diagonal />
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Islam Erkale</span>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        onCancel={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
      >
        {selected && (
          <div className="dialog-inner">
            <button
              className="dialog-close"
              onClick={() => setSelected(null)}
              aria-label="Close project"
            >
              Close <span>×</span>
            </button>
            <div className="section-kicker">{selected.type}</div>
            <h2>{selected.name}</h2>
            <p className="dialog-subtitle">{selected.subtitle}</p>
            <img src={publicAsset(`images/${selected.image}`)} alt={`${selected.name} design`} />
            <h3>Behind the project</h3>
            <p>{selected.description}</p>
            <div className="project-tools">{selected.tools}</div>
            <div className="dialog-actions">
              <a className="button button-dark" href={`#/work/${selected.page}`}>
                Full case study <Arrow diagonal />
              </a>
              {selected.url && (
                <a href={selected.url} target="_blank" rel="noreferrer" className="text-link">
                  Visit website <Arrow diagonal />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
