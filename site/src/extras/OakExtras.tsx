import "./oak.css";

const personas = [
  {
    name: "The weekend camper",
    meta: "Car boot · family of three · $200–400",
    want: "Comfort and a tent that goes up in the rain, without reading a manual.",
    fear: "Buying the wrong size and finding out at the campsite.",
  },
  {
    name: "The backpacker",
    meta: "Multi-day · solo · $300+",
    want: "Grams, packed volume, season rating, and a spec table that can be compared.",
    fear: "A 300 g difference that only shows up on day three.",
  },
  {
    name: "The first-timer",
    meta: "One trip · borrowed gear · $150",
    want: "A bundle that already works together, explained in plain language.",
    fear: "Missing a piece and being cold at 2 a.m.",
  },
];

const journey = [
  {
    stage: "Inspire",
    thought: "“I want to sleep outside this summer.”",
    friction: "Editorial imagery with no path to a product.",
    response: "Story blocks that link straight into a category.",
    value: 34,
  },
  {
    stage: "Research",
    thought: "“What size tent do I actually need?”",
    friction: "Category filters too coarse to narrow by weight or season.",
    response: "Filters for capacity, season and packed weight.",
    value: 52,
  },
  {
    stage: "Compare",
    thought: "“Is this one lighter than that one?”",
    friction: "Three tabs, three spec tables, three different layouts.",
    response: "A compare tray that keeps three products side by side.",
    value: 41,
  },
  {
    stage: "Decide",
    thought: "“Will it survive a real storm?”",
    friction: "No proof of durability beyond a product render.",
    response: "Field notes, material specs and a stated warranty.",
    value: 68,
  },
  {
    stage: "Checkout",
    thought: "“How much is shipping, really?”",
    friction: "Cost revealed only after an account is created.",
    response: "Guest checkout, shipping estimate in the cart.",
    value: 74,
  },
  {
    stage: "Aftercare",
    thought: "“How do I pitch this thing?”",
    friction: "Setup instructions buried in a PDF.",
    response: "Pitch guide and care steps on the product page.",
    value: 61,
  },
];

const pains = [
  {
    n: "01",
    title: "Spec tables that only make sense to people who already know.",
    text: "Packed size, hydrostatic head, season rating and trail weight decide the purchase, and every brand formats them differently. On a phone they turn into four horizontal scrolls.",
  },
  {
    n: "02",
    title: "The purchase happens on a phone, often outdoors.",
    text: "Campers research on mobile, sometimes on a weak connection. Heavy galleries, hover-only states and tiny variant pickers cost sales before the product is even read.",
  },
  {
    n: "03",
    title: "Durability is the real objection.",
    text: "At $300 the question is not “is it nice” but “will it last three seasons”. Materials, stitching, warranty and repair policy have to be visible next to the price.",
  },
  {
    n: "04",
    title: "Checkout asks for trust before it earns it.",
    text: "Account creation, surprise shipping and a long form are three reasons to abandon a cart that was already hard to fill.",
  },
];

const pdp = [
  { label: "Gallery with scale reference", note: "A person next to the tent, not a render on white" },
  { label: "Weight and packed size", note: "Stated in the first screen, in grams and litres" },
  { label: "Season and capacity", note: "Plain-language rating before the technical grid" },
  { label: "Compare toggle", note: "Add to the tray without leaving the page" },
  { label: "Field reviews", note: "Photos from real trips, sorted by conditions" },
  { label: "Warranty and repair", note: "Terms in the buy box, not in the footer" },
];

const checkout = [
  { step: "01", t: "Cart", d: "Shipping estimate and delivery window visible" },
  { step: "02", t: "Guest", d: "No account required to continue" },
  { step: "03", t: "Pay", d: "Express wallets first, card second" },
  { step: "04", t: "Confirm", d: "Setup guide sent with the receipt" },
];

export default function OakExtras() {
  return (
    <section className="case-section ex-block ex-oak">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / SPEC-SHEET DESIGN
      </div>
      <h2>
        A tent is bought on numbers.
        <br />
        <span className="serif">And justified by proof.</span>
      </h2>
      <p className="ex-lede">
        Oak was a self-initiated concept: an outdoor equipment storefront for people who compare
        before they commit. The work started from three buying behaviours rather than a moodboard,
        because the hardest part of outdoor commerce is not the photography. It is making a spec
        table readable on a phone, in the rain, with two tabs open.
      </p>

      <div className="ok-personas">
        <span className="ok-label">Three buyers, three levels of vocabulary</span>
        <div className="ok-persona-grid">
          {personas.map((p, i) => (
            <article key={p.name}>
              <span className="ok-index">P0{i + 1}</span>
              <h3>{p.name}</h3>
              <p className="ok-meta">{p.meta}</p>
              <dl>
                <div>
                  <dt>Wants</dt>
                  <dd>{p.want}</dd>
                </div>
                <div>
                  <dt>Fears</dt>
                  <dd>{p.fear}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      <div className="ok-pains">
        <span className="ok-label">Where the category loses people</span>
        {pains.map((p) => (
          <article key={p.n}>
            <span className="ok-n">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>

      <div className="ok-journey">
        <span className="ok-label">Journey map / intent against friction</span>
        <div className="ok-map">
          <div className="ok-map-head">
            <span>Stage</span>
            <span>What they are thinking</span>
            <span>Friction</span>
            <span>Design response</span>
          </div>
          {journey.map((j) => (
            <div key={j.stage} className="ok-map-row">
              <div className="ok-stage">
                <strong>{j.stage}</strong>
                <div className="ok-meter">
                  <span style={{ height: `${j.value}%` }} />
                </div>
              </div>
              <p className="ok-thought">{j.thought}</p>
              <p>{j.friction}</p>
              <p className="ok-response">{j.response}</p>
            </div>
          ))}
        </div>
        <p className="ex-note">
          The bar is intent, not satisfaction: it drops exactly where the buyer has to hold numbers
          in their head, which is where the compare tray does the work.
        </p>
      </div>

      <div className="ok-pdp">
        <div className="ok-pdp-phone">
          <div className="ok-notch" />
          <div className="ok-phone-body">
            <div className="ok-phone-img">OAK · 2P TENT</div>
            <h4>Ridgeline 2P</h4>
            <div className="ok-spec-row">
              <span>1.9 kg</span>
              <span>4.2 L packed</span>
              <span>3 season</span>
            </div>
            <div className="ok-buy">
              <span>$329</span>
              <em>Add to cart</em>
            </div>
            <div className="ok-sticky">Compare · Save</div>
          </div>
        </div>
        <div className="ok-pdp-list">
          <span className="ok-label">Anatomy of the product page</span>
          <ol>
            {pdp.map((row, i) => (
              <li key={row.label}>
                <span className="ok-li-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4>{row.label}</h4>
                  <p>{row.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="ok-checkout">
        <span className="ok-label">Checkout, stripped to four screens</span>
        <div className="ok-strip">
          {checkout.map((c) => (
            <div key={c.step}>
              <span>{c.step}</span>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </div>
          ))}
        </div>
        <p className="ex-note">
          The concept was tested with the persona scripts, not a general audience: each task began
          from a question the buyer would actually say out loud, such as “which of these fits two
          people and fits in a hatchback”.
        </p>
      </div>
    </section>
  );
}
