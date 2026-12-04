import { publicAsset } from "../publicAsset";

const modules = [
  {
    title: "Inventory management",
    items: [
      "Inventory count schedules",
      "\u201cWe have\u201d vs. \u201cwe should have\u201d comparison",
      "Supervisor approval workflow",
      "Par levels and order lists",
      "Email orders to suppliers",
    ],
  },
  {
    title: "Prep management",
    items: [
      "Par level management",
      "QR code batch tracking",
      "Automatic expiry calculation",
      "FIFO rotation and expiry alerts",
      "Auto prep tasks below par",
    ],
  },
  {
    title: "Task management",
    items: [
      "Automated daily task scheduling",
      "Smart assignment by availability",
      "PIN verification and photo proof",
      "Overdue reminders and rollover",
      "Opening and closing checklists",
    ],
  },
  {
    title: "Team & workforce",
    items: [
      "Employee profiles and roles",
      "PIN secured access",
      "Shift scheduling",
      "Labour cost tracking",
      "Clock in and out, weekly MVP",
    ],
  },
];

const kpis = [
  { value: "70\u201390%", label: "Food waste reduction" },
  { value: "70\u201390%", label: "Labour cost reduction" },
  { value: "1\u20134 hrs", label: "Saved per day" },
  { value: "Up to 80%", label: "Overall efficiency gain" },
];

const result = [
  { label: "Before", value: 71 },
  { label: "Month 1", value: 76 },
  { label: "Month 2", value: 83 },
  { label: "Month 3", value: 89 },
];

const locations = ["Downtown", "Westside", "Airport", "Richmond"];

const notifications = [
  {
    title: "Prep expiry alerts",
    text: "Batch expiry dates are recorded at prep time and the team is warned before anything turns.",
  },
  {
    title: "Task reminders",
    text: "Everyone with an assigned task gets a nudge, so the shift closes clean instead of quietly.",
  },
  {
    title: "Scheduled reports",
    text: "Daily or weekly report emails go out automatically, with the day, time and reports chosen in advance.",
  },
];

const problems = [
  {
    n: "01",
    problemTitle: "Tasks get missed. Accountability gets lost.",
    problemText:
      "Opening and closing tasks are forgotten and managers spend the day chasing the team.",
    solutionTitle: "Automated task management",
    solutionText: "Assign, verify and follow up on every daily task automatically.",
  },
  {
    n: "02",
    problemTitle: "Food waste is eating into your profits.",
    problemText: "Food expires before it is used and prep quantities are impossible to control.",
    solutionTitle: "Automated prep & label management",
    solutionText: "Track every batch with QR codes, automatic expiry dates and FIFO rotation.",
  },
  {
    n: "03",
    problemTitle: "You don\u2019t know what you have vs. what you should have.",
    problemText:
      "Counts are inaccurate and stock discrepancies go unnoticed until the money is gone.",
    solutionTitle: "Inventory control & reporting",
    solutionText:
      "Schedule counts, compare actual against expected stock and report automatically.",
  },
  {
    n: "04",
    problemTitle: "Managing your team takes too much time.",
    problemText: "Shift planning is complicated and labour costs are hard to keep under control.",
    solutionTitle: "Centralized workforce management",
    solutionText:
      "Plan shifts, track clock-ins and monitor labour cost and performance in one place.",
  },
  {
    n: "05",
    problemTitle: "Are your temperature logs always up to date?",
    problemText: "Manual temperature records are easy to miss and equipment issues go unnoticed.",
    solutionTitle: "Automated temperature & safety monitoring",
    solutionText: "IoT sensors and digital logs keep every reading current and inspection-ready.",
  },
  {
    n: "06",
    problemTitle: "Is every employee following the same standards?",
    problemText: "You cannot tell who has been trained or what they actually know.",
    solutionTitle: "Digital training & quiz management",
    solutionText: "Assign training, run quizzes and track results for every employee.",
  },
  {
    n: "07",
    problemTitle: "Customer complaints can go unnoticed.",
    problemText:
      "Negative Google reviews and guest feedback slip past the team, especially across locations.",
    solutionTitle: "Review & real-time feedback management",
    solutionText: "Track Google ratings, review trends and live restroom feedback in one view.",
  },
  {
    n: "08",
    problemTitle: "You can\u2019t be everywhere at once.",
    problemText: "Branch performance is hard to compare and standards drift between locations.",
    solutionTitle: "Centralized operations & analytics",
    solutionText: "One dashboard for tasks, labour cost and productivity across every location.",
  },
];

const wireframes = [
  {
    src: "images/inplusone/platform-architecture.jpg",
    tag: "Architecture",
    title: "The whole platform on one page",
    caption:
      "Field operations on the phone, the management portal on the desktop, and one dock holding the five pillars together.",
    wide: true,
  },
  {
    src: "images/inplusone/admin-portal.jpg",
    tag: "Desktop / Admin",
    title: "Admin dashboard & 14-step setup",
    caption:
      "Every metric an owner opens the app for, plus a setup wizard that takes a new location from branding to pay rules.",
  },
  {
    src: "images/inplusone/operations-workforce.jpg",
    tag: "Desktop / Operations",
    title: "Operations & workforce modules",
    caption:
      "Shift scheduler, inventory table, supplier orders and the master menu, mapped before a single screen was styled.",
  },
  {
    src: "images/inplusone/supervisor-academy.jpg",
    tag: "Desktop / Supervisor",
    title: "Supervisor portal, academy & technical tracking",
    caption:
      "The supervisor view pairs location KPIs with the training library, temperature logs and review compliance.",
  },
  {
    src: "images/inplusone/mobile-customer.jpg",
    tag: "Mobile / Customer",
    title: "Location staff & customer-facing screens",
    caption:
      "Task lists, prep scanning and food safety guides sit beside the QR menu, checkout and the post-purchase review ask.",
  },
  {
    src: "images/inplusone/mobile-location-flow.jpg",
    tag: "Mobile / Flow",
    title: "A shift, screen by screen",
    caption:
      "Task list, scan prep modal, notifications drawer and settings, drawn as one continuous shift rather than isolated screens.",
  },
  {
    src: "images/inplusone/mobile-desktop-flow.jpg",
    tag: "System map",
    title: "Where the field meets the office",
    caption:
      "What a staff member sees at 7am and what the owner sees at 7pm, connected by the same data.",
  },
];

const screens = [
  {
    src: "images/inplusone/app-trainings.png",
    tag: "Academy",
    title: "Trainings",
    caption: "Courses, categories and duration in one sortable table.",
  },
  {
    src: "images/inplusone/app-orders.png",
    tag: "Orders",
    title: "Order management",
    caption: "Placed orders by location and supplier, every line item priced.",
  },
  {
    src: "images/inplusone/app-menu.png",
    tag: "Menu",
    title: "Menu management",
    caption: "One master menu with cost, price and margin on each recipe card.",
  },
];

export default function InPlusOneExtras() {
  return (
    <section className="case-section ex-block ex-inplus">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / PRODUCT &amp; RESULTS
      </div>
      <h2>
        From a screen
        <br />
        <span className="serif">to a Tuesday lunch service.</span>
      </h2>
      <p className="ex-lede">
        In Plus One is a full restaurant operating system: inventory, prep, tasks, scheduling and
        reporting in one place. The design work was less about making the software look good and
        more about making a busy kitchen trust it inside a single shift.
      </p>

      <div className="ex-kpis">
        {kpis.map((kpi) => (
          <div key={kpi.label}>
            <strong>{kpi.value}</strong>
            <span>{kpi.label}</span>
          </div>
        ))}
      </div>

      <div className="ex-sub">
        <span className="section-kicker">PROBLEMS &amp; SOLUTIONS</span>
        <h3>
          Your restaurant has problems.
          <br />
          <span className="serif">We designed the answers.</span>
        </h3>
        <p className="ex-lede">
          From missed tasks and food waste to inconsistent operations and poor visibility, IN+1 was
          scoped around eight things that actually go wrong in a restaurant day. Every module in the
          product answers one of them.
        </p>

        <nav className="ex-jump" aria-label="Jump to a problem">
          <span className="ex-jump-label">Jump to a problem</span>
          {problems.map((item) => (
            <a key={item.n} href={"#inplus-problem-" + item.n}>
              {item.n}
            </a>
          ))}
        </nav>

        <div className="ex-probs">
          {problems.map((item) => (
            <article key={item.n} id={"inplus-problem-" + item.n} className="ex-prob">
              <div className="ex-prob-head">
                <span className="ex-prob-num">{item.n}</span>
                <span className="ex-prob-label">The problem</span>
              </div>
              <h4>{item.problemTitle}</h4>
              <p>{item.problemText}</p>
              <div className="ex-prob-sol">
                <span className="ex-prob-label">Our solution</span>
                <h5>{item.solutionTitle}</h5>
                <p>{item.solutionText}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">THE SYSTEM / FOUR PILLARS</span>
        <div className="ex-module-grid">
          {modules.map((module, index) => (
            <article key={module.title} className="ex-pillar">
              <span className="ex-pillar-index">0{index + 1}</span>
              <h3>{module.title}</h3>
              <ul>
                {module.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">WIREFRAMES / PROTOTYPING</span>
        <h3>
          Eight problems, drawn
          <br />
          <span className="serif">before anything was styled.</span>
        </h3>
        <p className="ex-lede">
          The first pass was structure, not surface: which modules exist, which screen owns which
          decision, and how a staff member on a phone and an owner on a desktop stay inside the same
          system. These are the working wireframes the product was built from.
        </p>

        <div className="ex-wire-grid">
          {wireframes.map((wire) => (
            <figure key={wire.src} className={wire.wide ? "ex-wire ex-wire-wide" : "ex-wire"}>
              <div className="ex-wire-frame">
                <img src={publicAsset(wire.src)} alt={wire.title + " wireframe"} loading="lazy" />
              </div>
              <figcaption>
                <span className="ex-wire-tag">{wire.tag}</span>
                <strong>{wire.title}</strong>
                <span className="ex-wire-caption">{wire.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">THE BUILT PRODUCT / SCREENS</span>
        <div className="ex-screens">
          {screens.map((screen) => (
            <figure key={screen.src} className="ex-screen">
              <div className="ex-wire-frame">
                <img src={publicAsset(screen.src)} alt={screen.title + " screen"} loading="lazy" />
              </div>
              <figcaption>
                <span className="ex-wire-tag">{screen.tag}</span>
                <strong>{screen.title}</strong>
                <span className="ex-wire-caption">{screen.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">LIVE CUSTOMER RESULT / PIZZA GARDEN</span>
        <div className="ex-result">
          <div className="ex-result-copy">
            <h3>
              Task completion went from 71% to 89%
              <br />
              <span className="serif">in four months of measured use.</span>
            </h3>
            <p>
              Nobody at Pizza Garden knew their real task completion rate before the system was in
              place. Once every opening and closing task was assigned, photographed and verified,
              the number stopped being a guess.
            </p>
            <div className="ex-result-badge">
              <strong>+18</strong>
              <span>percentage points</span>
            </div>
          </div>
          <div className="ex-chart" role="img" aria-label="Task completion rising from 71 to 89 percent over four months">
            {result.map((bar) => (
              <div key={bar.label} className="ex-bar-wrap">
                <span className="ex-bar-value">{bar.value}%</span>
                <div className="ex-bar" style={{ height: bar.value + "%" }} />
                <span className="ex-bar-label">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ex-sub">
        <span className="section-kicker">OPERATIONS / ONE SCREEN, EVERY LOCATION</span>
        <div className="ex-ops">
          <div className="ex-ops-card">
            <h4>Multi-location dashboard</h4>
            <p>
              Owners compare stock, waste and task performance across every branch in one view,
              without switching tools or waiting for a weekly export.
            </p>
            <div className="ex-locations">
              {locations.map((location) => (
                <span key={location}>
                  {location}
                  <em>Live</em>
                </span>
              ))}
            </div>
          </div>
          <div className="ex-ops-card">
            <h4>Notifications that arrive on time</h4>
            <div className="ex-notifications">
              {notifications.map((item) => (
                <div key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="ex-note">
          Efficiency ranges and the ROI example are the client&rsquo;s own published estimates,
          based on industry benchmarks and live customer use. The Pizza Garden result is a measured
          in-product outcome, not a projection.
        </p>
      </div>
    </section>
  );
}
