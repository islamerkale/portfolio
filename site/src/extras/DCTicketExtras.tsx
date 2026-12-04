import "./dcticket.css";

const pains = [
  {
    n: "01",
    title: "The ticket arrives as paper.",
    text: "Citation number, issue time, meter number, amount and deadline are printed in small type on a slip that lives on a windscreen. Typing that number correctly is the first thing the current process asks of a driver.",
    tag: "Lookup friction",
  },
  {
    n: "02",
    title: "Contesting has rules nobody explains.",
    text: "Photos of the sign, the meter, a valid permit, proof of sale: the evidence that decides an appeal is never listed where the driver can see it before they start.",
    tag: "Abandoned appeals",
  },
  {
    n: "03",
    title: "Paying feels like giving up.",
    text: "Drivers hesitate because it is not clear whether paying closes the right to contest, or what happens to the amount while a dispute is open.",
    tag: "Payment anxiety",
  },
  {
    n: "04",
    title: "Then it goes quiet.",
    text: "Once an appeal is filed, status lives in an adjudication queue with no notification until a decision letter arrives, sometimes weeks later.",
    tag: "Silent waiting",
  },
];

const channels = [
  { channel: "Paper notice", job: "Learn the citation exists", friction: "Readability, damage, weather" },
  { channel: "Ticket portal", job: "Look up and pay", friction: "Manual entry, separate account" },
  { channel: "Phone line", job: "Ask a question", friction: "Queue, office hours" },
  { channel: "Mail / hearing", job: "Contest formally", friction: "Forms, deadlines, postage" },
];

const before = [
  "Find the paper notice",
  "Type the citation number into a portal",
  "Search what the violation means",
  "Decide pay or contest, alone",
  "Post or attend a hearing",
  "Wait for a letter",
];

const after = [
  "Scan or look up by plate",
  "Read the violation, photo and deadline",
  "Choose pay or contest with the evidence list",
  "Track the decision in the app",
];

const reasons = [
  { reason: "Sign or meter unreadable", evidence: "Photos of the sign, the meter, the street" },
  { reason: "Valid permit or payment", evidence: "Permit number, receipt, session screenshot" },
  { reason: "Not my vehicle", evidence: "Registration, plate photo, sale or transfer record" },
  { reason: "Emergency or breakdown", evidence: "Tow receipt, repair invoice, timestamped photo" },
];

const timeline = [
  { t: "Filed", d: "Receipt with a case number, instantly" },
  { t: "Under review", d: "Stated window, with a countdown" },
  { t: "Decision", d: "Dismissed, reduced, or upheld with the reason" },
  { t: "Resolve", d: "Pay in app, or file the next appeal" },
];

const journey = [
  { step: "01", t: "Notice", d: "A slip on the windscreen, or a letter." },
  { step: "02", t: "Lookup", d: "Scan the citation or search the plate." },
  { step: "03", t: "Understand", d: "Photo, location, rule, amount, deadline." },
  { step: "04", t: "Decide", d: "Pay now, or contest with a checklist." },
  { step: "05", t: "Track", d: "Status, window, and the decision." },
  { step: "06", t: "Close", d: "Receipt, or the next step in the chain." },
];

export default function DCTicketExtras() {
  return (
    <section className="case-section ex-block ex-dc">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / CIVIC SERVICE DESIGN
      </div>
      <h2>
        One ticket, four systems.
        <br />
        <span className="serif">And one clear way through.</span>
      </h2>
      <p className="ex-lede">
        A parking ticket in Washington DC is not one task. It is a paper notice, a portal, a phone
        line, a mailed appeal and a hearing, each with its own vocabulary and its own deadline. The
        concept put all of it behind one guided flow: look it up, understand it, decide, then watch
        the decision arrive.
      </p>

      <div className="dc-split">
        <div className="dc-phone">
          <div className="dc-status">
            <span>9:41</span>
            <em>DC Ticket</em>
          </div>
          <div className="dc-card">
            <div className="dc-card-top">
              <span className="dc-badge">Open</span>
              <span className="dc-amount">$100</span>
            </div>
            <h4>No parking · rush hour</h4>
            <p className="dc-loc">14th St NW · issued 08:12</p>
            <div className="dc-countdown">
              <span>Contest window</span>
              <strong>24 days left</strong>
              <div className="dc-bar">
                <i style={{ width: "80%" }} />
              </div>
            </div>
            <div className="dc-actions">
              <span className="is-primary">Contest</span>
              <span>Pay $100</span>
            </div>
          </div>
          <div className="dc-hint">Evidence needed for this violation: 2 photos, permit if any</div>
        </div>

        <div className="dc-copy">
          <span className="dc-label">The core screen</span>
          <p>
            One card answers the four questions that decide everything: what am I accused of, how
            much is it, how long do I have, and what happens if I disagree. The deadline is a
            countdown, not a date, because a date is something people misread.
          </p>
          <div className="dc-channels">
            {channels.map((c) => (
              <div key={c.channel}>
                <strong>{c.channel}</strong>
                <span>{c.job}</span>
                <em>{c.friction}</em>
              </div>
            ))}
          </div>
          <p className="dc-note">
            Four channels, four accounts, four vocabularies. The app does not replace the agencies;
            it replaces the switching between them.
          </p>
        </div>
      </div>

      <div className="dc-pains">
        {pains.map((p) => (
          <article key={p.n}>
            <span className="dc-n">{p.n}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            <span className="dc-tag">{p.tag}</span>
          </article>
        ))}
      </div>

      <div className="dc-compare">
        <div className="dc-col">
          <span className="dc-label">Today</span>
          <h3>Six steps, four channels</h3>
          <ol>
            {before.map((b, i) => (
              <li key={b}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {b}
              </li>
            ))}
          </ol>
        </div>
        <div className="dc-arrow">→</div>
        <div className="dc-col is-after">
          <span className="dc-label">In the app</span>
          <h3>Four steps, one place</h3>
          <ol>
            {after.map((a, i) => (
              <li key={a}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="dc-reasons">
        <span className="dc-label">Contest flow / reason decides the evidence</span>
        <div className="dc-reason-grid">
          {reasons.map((r) => (
            <article key={r.reason}>
              <h4>{r.reason}</h4>
              <p>{r.evidence}</p>
            </article>
          ))}
        </div>
        <p className="ex-note">
          Instead of a free-text box, the reason selects the checklist. The driver never has to
          guess what counts as proof, and the reviewer receives a complete file.
        </p>
      </div>

      <div className="dc-timeline">
        <span className="dc-label">After submitting / what the app promises</span>
        <div className="dc-rail">
          {timeline.map((t, i) => (
            <div key={t.t} className={i === 0 ? "is-done" : ""}>
              <span className="dc-dot" />
              <h4>{t.t}</h4>
              <p>{t.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dc-journey">
        <span className="dc-label">End-to-end journey</span>
        <div className="dc-steps">
          {journey.map((j) => (
            <div key={j.step}>
              <span>{j.step}</span>
              <h4>{j.t}</h4>
              <p>{j.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
