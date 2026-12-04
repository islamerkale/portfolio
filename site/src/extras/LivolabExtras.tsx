import "./livolab.css";

const painPoints = [
  {
    n: "01",
    title: "Choosing a plan is a health decision, not a price decision.",
    text: "Gold, Diamond and VIP are not three prices of the same thing: one is a group class, one is one-to-one, one includes outdoor sessions in the instructor’s city. A beginner cannot tell which one is safe to buy.",
    cost: "Wrong-plan DMs on WhatsApp",
  },
  {
    n: "02",
    title: "The one warning that changes everything was buried.",
    text: "“If you have a spine problem, the other plans are a better fit” sat inside a checklist bullet. The visitor most at risk of buying the wrong plan is the one least likely to read that far.",
    cost: "Refunds and restarts",
  },
  {
    n: "03",
    title: "Twelve prices, one memory.",
    text: "Each plan carries four commitments — single class, one week, one month, two months — with VAT included and a 20% discount on the longer ones. Comparing means scrolling back and forth.",
    cost: "Hesitation at the price",
  },
  {
    n: "04",
    title: "A solo instructor has to earn trust alone.",
    text: "No studio, no reception desk, no review platform. Credibility had to come from certificates, a named method and verified student quotes.",
    cost: "Silent exits",
  },
];

const quiz = [
  { n: "01", q: "Pilates experience", a: ["New", "Some", "Regular"] },
  { n: "02", q: "Days per week", a: ["2 days", "3 days"] },
  { n: "03", q: "Any spine condition", a: ["Yes", "No"], branch: true },
  { n: "04", q: "Training preference", a: ["Group", "1:1", "Mixed"], branch: true },
  { n: "05", q: "Your goal", a: ["Health", "Posture", "Strength"] },
];

const routes = [
  {
    tag: "Route A",
    cond: "Spine condition = yes",
    plan: "Diamond or VIP",
    why: "One-to-one repertoire, built around the condition and reviewed monthly.",
    tone: "safe",
  },
  {
    tag: "Route B",
    cond: "No condition + group",
    plan: "Gold",
    why: "Three live classes a week in a small women-only group, from 300 ₺ a class.",
    tone: "group",
  },
  {
    tag: "Route C",
    cond: "Wants outdoor + in city",
    plan: "VIP",
    why: "The only plan with an in-person session each week plus a monthly review.",
    tone: "hybrid",
  },
];

const plans = [
  {
    name: "Gold",
    fit: "Group, all levels",
    format: "Live group class",
    cadence: "3 a week · 12 a month",
    entry: "300 ₺ / class",
    month: "3.800 ₺ / month",
    note: "Minimum five people, 45 minutes, women only",
  },
  {
    name: "Diamond",
    fit: "One-to-one",
    format: "Private, live",
    cadence: "2 or 3 a week",
    entry: "8.000 ₺ / 8 classes",
    month: "10.000 ₺ / 12 classes",
    note: "Personal repertoire plus a gift stretching recording",
    popular: true,
  },
  {
    name: "VIP",
    fit: "One-to-one + outdoors",
    format: "Private, live + in person",
    cadence: "2 or 3 a week",
    entry: "12.400 ₺ / 8 classes",
    month: "13.600 ₺ / 12 classes",
    note: "One outdoor session weekly, monthly evaluation",
  },
];

const journey = [
  { step: "01", place: "Instagram", what: "A reel, a link in bio.", mood: "curious" },
  { step: "02", place: "Hero", what: "200+ students, 3+ years, 4.9.", mood: "interested" },
  { step: "03", place: "Packages", what: "Three plans, twelve prices.", mood: "unsure" },
  { step: "04", place: "Quiz", what: "Five questions, two minutes.", mood: "guided" },
  { step: "05", place: "Result", what: "One plan, with the reason.", mood: "decided" },
  { step: "06", place: "WhatsApp", what: "Schedule and payment agreed.", mood: "committed" },
  { step: "07", place: "First class", what: "Then the two-month plan.", mood: "retained" },
];

export default function LivolabExtras() {
  return (
    <section className="case-section ex-block ex-livo">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / DECISION DESIGN
      </div>
      <h2>
        Three plans, one right answer.
        <br />
        <span className="serif">The quiz does the asking.</span>
      </h2>
      <p className="ex-lede">
        Livolab is a one-instructor online Pilates studio selling memberships from a single page,
        in Turkish, to an audience arriving from Instagram on a phone. There is no receptionist to
        ask “is this right for my back?”, so the page had to ask instead: a five-step test that ends
        on one recommended plan, then a price ladder short enough to hold in your head.
      </p>

      <div className="lv-purpose">
        <span className="lv-label">The job of the page</span>
        <p>
          Convert a warm follower into a paying member without a sales conversation: qualify the
          body, route the risk, and make the commitment length the only remaining choice.
        </p>
        <div className="lv-roles">
          <span>Qualify</span>
          <span>Route</span>
          <span>Reassure</span>
          <span>Hand over</span>
        </div>
      </div>

      <div className="lv-pains">
        {painPoints.map((p) => (
          <article key={p.n}>
            <span className="lv-num">{p.n}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            <span className="lv-cost">{p.cost}</span>
          </article>
        ))}
      </div>

      <div className="lv-quiz">
        <div className="lv-quiz-head">
          <span className="lv-label">The five-step test</span>
          <span className="lv-quiz-note">One question per screen · progress in percent</span>
        </div>
        <div className="lv-steps">
          {quiz.map((s, i) => (
            <div key={s.n} className={`lv-step ${s.branch ? "is-branch" : ""}`}>
              <span className="lv-step-n">{s.n}</span>
              <h4>{s.q}</h4>
              <div className="lv-answers">
                {s.a.map((a) => (
                  <em key={a}>{a}</em>
                ))}
              </div>
              <span className="lv-progress" style={{ width: `${(i + 1) * 20}%` }} />
            </div>
          ))}
        </div>
        <div className="lv-routes">
          {routes.map((r) => (
            <article key={r.tag} className={`lv-route is-${r.tone}`}>
              <span className="lv-route-tag">{r.tag}</span>
              <span className="lv-route-cond">{r.cond}</span>
              <strong>{r.plan}</strong>
              <p>{r.why}</p>
            </article>
          ))}
        </div>
        <p className="ex-note">
          The spine question is the safety valve: a “yes” never lands on the group plan, which is
          exactly the decision the old bullet list was asking the visitor to make alone.
        </p>
      </div>

      <div className="lv-ladder">
        <span className="lv-label">The price ladder</span>
        <div className="lv-table">
          {plans.map((p) => (
            <article key={p.name} className={p.popular ? "is-popular" : ""}>
              <header>
                <h3>{p.name}</h3>
                {p.popular && <span className="lv-flag">Most chosen</span>}
                <span className="lv-fit">{p.fit}</span>
              </header>
              <dl>
                <div>
                  <dt>Format</dt>
                  <dd>{p.format}</dd>
                </div>
                <div>
                  <dt>Cadence</dt>
                  <dd>{p.cadence}</dd>
                </div>
                <div>
                  <dt>Entry</dt>
                  <dd>{p.entry}</dd>
                </div>
                <div>
                  <dt>Monthly</dt>
                  <dd>{p.month}</dd>
                </div>
              </dl>
              <p className="lv-plan-note">{p.note}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="lv-journey">
        <span className="lv-label">Journey, from reel to renewal</span>
        <div className="lv-track">
          {journey.map((j) => (
            <div key={j.step} className={`lv-node is-${j.mood}`}>
              <span className="lv-dot" />
              <span className="lv-place">{j.place}</span>
              <p>{j.what}</p>
              <em>{j.step}</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
