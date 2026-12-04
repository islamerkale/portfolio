const research = [
  {
    discovery: "Competitive audit",
    finding:
      "4 out of 5 competitors either bury clinical proof behind dense academic PDFs or rely on vague marketing claims without data.",
    implication:
      "How might we present peer-reviewed data in an interactive, scannable format without losing scientific rigour?",
    tone: "green",
  },
  {
    discovery: "User interviews",
    finding:
      "B2B stakeholders spend under 15 seconds scanning the landing page for certifications, partnerships and lab credentials before deciding to stay.",
    implication: "How might we establish immediate institutional trust above the fold?",
    tone: "blue",
  },
  {
    discovery: "Conversion friction analysis",
    finding:
      "A high density of specialised biotech terminology creates cognitive overload for non-specialist partners and investors.",
    implication:
      "How might we layer technical depth with progressive disclosure: plain summary, then visual diagram, then full clinical spec?",
    tone: "green",
  },
  {
    discovery: "Conversion friction analysis",
    finding:
      "Multi-field generic contact forms had high abandonment among busy researchers and clinic directors.",
    implication:
      "How might we tailor the inquiry flow to the visitor's intent: partnership, demo or research access?",
    tone: "amber",
  },
];

const metrics = [
  {
    value: "78%",
    label:
      "cited verifiable clinical evidence and certifications as the number one factor before booking a demo.",
  },
  {
    value: "64%",
    label:
      "abandoned health-tech sites that forced a long form before showing a product overview or whitepaper.",
  },
  {
    value: "3\u00d7",
    label:
      "faster comprehension when lab processes were paired with step-by-step visuals instead of text blocks.",
  },
];

const journey = [
  {
    stage: "Awareness",
    score: "+0.5",
    positive: true,
    action: "Lands on the site from search or an industry article.",
    pain: "May not grasp how Moon Life Labs differs from competitors within the first five seconds.",
    opportunity: "A clear value proposition in the hero, backed by credibility markers.",
  },
  {
    stage: "Exploration",
    score: "+1.2",
    positive: true,
    action: "Explores the solutions, the technology stack and the laboratory work.",
    pain: "Heavy technical jargon reduces readability.",
    opportunity: "Interactive visual summaries and progressive disclosure.",
  },
  {
    stage: "Evaluation",
    score: "\u22120.4",
    positive: false,
    action: "Compares clinical findings, certifications and case studies.",
    pain: "Trust drops when evidence and transparency feel incomplete.",
    opportunity: "Downloadable briefs, verified data tables and clear filtering.",
  },
  {
    stage: "Action",
    score: "+1.5",
    positive: true,
    action: "Submits a demo request or schedules a call with the team.",
    pain: "Long, rigid forms cause drop-off.",
    opportunity: "A short, goal-oriented multi-step form with instant feedback.",
  },
  {
    stage: "Advocacy",
    score: "+1.8",
    positive: true,
    action: "Subscribes to updates and shares resources with colleagues.",
    pain: "Uncertainty about the next step after submitting a request.",
    opportunity: "Automated confirmation, a response timeline and one-click sharing.",
  },
];

const flow = [
  {
    label: "A / Solutions",
    tone: "yellow",
    steps: ["Solutions and tech catalogue", "Product specs and clinical data"],
    note: "Not enough detail? A dedicated FAQ spec answers the question in place.",
  },
  {
    label: "B / Science",
    tone: "grey",
    steps: ["Lab research and publications hub", "Case studies and peer validation"],
    note: "Evidence first for the researcher segment.",
  },
  {
    label: "C / Company",
    tone: "orange",
    steps: ["Company and vision", "Safety, certifications and compliance"],
    note: "Reassurance first for enterprise partners.",
  },
];

const publicNav = ["Home", "Shop", "Wholesale", "About", "Calculator", "Blog", "Contact"];

const utilities = [
  { label: "Currency", items: ["USD", "EURO", "CAD", "INR", "THB", "PKR", "GBP"] },
  { label: "Language", items: ["EN", "FR", "ES", "TH"] },
];

const admin = [
  { title: "Products", items: ["Table", "New product"] },
  { title: "Blog", items: ["Table", "New post"] },
  { title: "Inquiries", items: ["All", "New", "Contacted", "Closed"] },
  { title: "Content", items: ["Branding", "Home", "About", "Contact", "Age gate"] },
  { title: "Reports", items: ["Live dashboard"] },
  { title: "Consents", items: ["Age gate log"] },
];

const external = ["WhatsApp", "Email", "Instagram"];

const curvePoints = "8,24 29,15.6 50,34.8 71,12 92,8.4";

export default function MoonLifeExtras() {
  return (
    <section className="case-section ex-block ex-moon">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / RESEARCH &amp; ARCHITECTURE
      </div>
      <h2>
        What the research
        <br />
        <span className="serif">actually told us.</span>
      </h2>
      <p className="ex-lede">
        Discovery came before any interface. Four findings set the rules of the project: prove
        credibility in seconds, then let each visitor choose how deep they want to go.
      </p>

      <span className="ex-table-title">Core research insights &amp; &ldquo;how might we&rdquo; statements</span>
      <div className="ex-table">
        <div className="ex-table-row ex-table-head">
          <span>Discovery</span>
          <span>Key finding (the what)</span>
          <span>Design implication (the so what)</span>
        </div>
        {research.map((row) => (
          <div className="ex-table-row" key={row.finding}>
            <span className="ex-cell ex-cell-discovery">{row.discovery}</span>
            <span className={`ex-cell ex-cell-${row.tone}`}>{row.finding}</span>
            <span className={`ex-cell ex-cell-${row.tone}`}>{row.implication}</span>
          </div>
        ))}
      </div>

      <div className="ex-metrics">
        <span className="ex-metrics-title">Quantitative validation snapshot</span>
        <div className="ex-metrics-grid">
          {metrics.map((metric) => (
            <div key={metric.value}>
              <strong>{metric.value}</strong>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">JOURNEY MAP / SENTIMENT BY STAGE</span>
        <h3>
          Trust is won at evaluation,
          <br />
          <span className="serif">so that is where the design works hardest.</span>
        </h3>
        <div className="ex-curve-wrap">
          <svg viewBox="0 0 100 60" className="ex-curve" role="img" aria-label="Sentiment across five journey stages">
            <line x1="2" y1="30" x2="98" y2="30" className="ex-curve-axis" />
            <polyline points={curvePoints} className="ex-curve-line" />
            <circle cx="8" cy="24" r="2.2" className="ex-dot-up" />
            <circle cx="29" cy="15.6" r="2.2" className="ex-dot-up" />
            <circle cx="50" cy="34.8" r="2.2" className="ex-dot-down" />
            <circle cx="71" cy="12" r="2.2" className="ex-dot-up" />
            <circle cx="92" cy="8.4" r="2.2" className="ex-dot-up" />
          </svg>
          <div className="ex-curve-labels">
            {journey.map((stage) => (
              <span key={stage.stage}>
                {stage.stage}
                <small>{stage.score}</small>
              </span>
            ))}
          </div>
        </div>
        <div className="ex-stage-grid">
          {journey.map((stage) => (
            <article
              key={stage.stage}
              className={stage.positive ? "ex-stage" : "ex-stage ex-stage-low"}
            >
              <header>
                <h4>{stage.stage}</h4>
                <span className={stage.positive ? "ex-score up" : "ex-score down"}>{stage.score}</span>
              </header>
              <div className="ex-stage-line ex-stage-action">
                <span>User action</span>
                <p>{stage.action}</p>
              </div>
              <div className="ex-stage-line ex-stage-pain">
                <span>Pain point</span>
                <p>{stage.pain}</p>
              </div>
              <div className="ex-stage-line ex-stage-opp">
                <span>UX opportunity</span>
                <p>{stage.opportunity}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">USER FLOW / THREE INTENTS, ONE GOAL</span>
        <div className="ex-flow">
          <div className="ex-flow-node ex-flow-home">
            Home page
            <small>One entry point, three distinct intents</small>
          </div>
          <div className="ex-flow-paths">
            {flow.map((path) => (
              <article key={path.label} className={`ex-flow-path ex-flow-${path.tone}`}>
                <span className="ex-flow-label">{path.label}</span>
                {path.steps.map((step) => (
                  <span key={step} className="ex-flow-step">
                    {step}
                  </span>
                ))}
                <small>{path.note}</small>
              </article>
            ))}
          </div>
          <div className="ex-flow-converge">
            <span className="ex-flow-node">Consultation, demo or lead form validation</span>
            <span className="ex-flow-down">↓</span>
            <span className="ex-flow-node ex-flow-done">Calendar booking confirmed</span>
          </div>
          <div className="ex-flow-notes">
            <p>
              <span>UX objective</span>
              Segment incoming visitors into commercial buyers, scientific researchers and
              prospective enterprise partners.
            </p>
            <p>
              <span>Conversion goal</span>
              Frictionless self-selection through a clear tri-column intent navigation.
            </p>
          </div>
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">SITE MAP / PUBLIC SIDE &amp; BACK OFFICE</span>
        <div className="ex-board">
          <div className="ex-board-col">
            <span className="ex-board-title">Primary navigation</span>
            <ul className="ex-nav-list">
              {publicNav.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="ex-board-note">
              Seven top-level destinations, each one mapped to a research or commercial intent.
            </span>
          </div>
          <div className="ex-board-col">
            <span className="ex-board-title">Utilities &amp; access</span>
            {utilities.map((group) => (
              <div className="ex-utility" key={group.label}>
                <span>{group.label}</span>
                <div>
                  {group.items.map((item) => (
                    <em key={item}>{item}</em>
                  ))}
                </div>
              </div>
            ))}
            <div className="ex-gate">
              <span className="ex-gate-ok">Age verification required</span>
              <span className="ex-gate-no">Decline → exit</span>
            </div>
          </div>
          <div className="ex-board-col">
            <span className="ex-board-title">Back office</span>
            {admin.map((group) => (
              <div className="ex-admin" key={group.title}>
                <h4>{group.title}</h4>
                <span>{group.items.join(" \u00b7 ")}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ex-external">
          <span>External touchpoints</span>
          {external.map((item) => (
            <em key={item}>{item}</em>
          ))}
        </div>
      </div>
    </section>
  );
}
