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
                <div className="ex-bar" style={{ height: `${bar.value}%` }} />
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
