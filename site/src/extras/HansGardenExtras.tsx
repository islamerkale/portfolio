import "./hansgarden.css";

const sitemap = [
  { page: "Home", job: "Story, badges, collection preview, 10% capture", items: "Hero · trust badges · 4 products · wholesale card · blog · contact" },
  { page: "Shop", job: "One shelf, five bottles, two sizes", items: "3 dipping blends · 100 ml · 375 ml" },
  { page: "Product", job: "Justify the bottle before the price", items: "Harvest · press · tasting · size variants" },
  { page: "Wholesale", job: "A separate door for trade buyers", items: "Inquiry form · volume · follow-up" },
  { page: "Blog", job: "Earn search, then link back to the shelf", items: "Wellness · pairings · olive garden" },
  { page: "About", job: "The family behind the label", items: "Growers · Turkiye → Oregon · process" },
];

const doors = [
  {
    tag: "Door 01",
    name: "Retail",
    who: "Gift buyer, home cook, holiday shopper",
    needs: ["What does it taste like", "Will it arrive before the weekend", "Is $30 fair"],
    path: ["Home", "Shop", "Product", "Cart", "Checkout"],
  },
  {
    tag: "Door 02",
    name: "Wholesale",
    who: "Restaurant, deli, specialty grocer",
    needs: ["Case pricing", "Lead time", "Consistency across harvests"],
    path: ["Home", "Wholesale", "Form", "Reply"],
  },
];

const bottle = [
  { k: "Origin", v: "Family groves in Türkiye, bottled for Oregon" },
  { k: "Harvest", v: "2025 early harvest, single season" },
  { k: "Method", v: "100% cold pressed, unfiltered character" },
  { k: "Format", v: "100 ml for the table, 375 ml for the kitchen" },
  { k: "Use", v: "Dipping blends built for bread, salads, finishing" },
  { k: "Care", v: "Dark glass, cool shelf, use within the season" },
];

const shelf = [
  { name: "Mediterranean Heritage", kind: "Dipping blend", price: "$8" },
  { name: "Anatolian Fire", kind: "Spicy dipping blend", price: "$8" },
  { name: "Aegean Breeze", kind: "Dipping blend", price: "$8" },
  { name: "Extra Virgin · 100 ml", kind: "Early harvest", price: "$10" },
  { name: "Extra Virgin · 375 ml", kind: "Early harvest", price: "$30" },
];

const pains = [
  {
    n: "01",
    title: "A $30 bottle competes with $10 commodity oil.",
    text: "Price is the first thing a first-time buyer checks, and the last thing the page can defend. Provenance, harvest year and cold press have to arrive before the price does.",
  },
  {
    n: "02",
    title: "Two buyers, one storefront.",
    text: "A gift buyer wants a beautiful bottle by Friday. A restaurant wants case pricing and a lead time. Sending both through the same funnel makes the trade buyer feel like a retail customer and the retail buyer feel like a wholesaler.",
  },
  {
    n: "03",
    title: "A five-product catalog has to build a basket.",
    text: "Free shipping starts at $100, which a single $30 bottle never reaches. The $8 dipping blends exist to close that gap, so they need to be one tap away from the bottle page.",
  },
];

const retailJourney = [
  { step: "Ad or Instagram", what: "A bottle in a kitchen, not a bottle on white." },
  { step: "Home", what: "Harvest, family, origin badges answer “who made this”." },
  { step: "Shelf", what: "Five bottles, prices visible, no scrolling for cost." },
  { step: "Product", what: "Tasting notes, size choice, pairing suggestion." },
  { step: "Basket", what: "Blends added to pass the $100 shipping line." },
  { step: "After", what: "10% capture for the second bottle." },
];

export default function HansGardenExtras() {
  return (
    <section className="case-section ex-block ex-hans">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / STOREFRONT ARCHITECTURE
      </div>
      <h2>
        A $30 bottle needs a story.
        <br />
        <span className="serif">And a door for every buyer.</span>
      </h2>
      <p className="ex-lede">
        Hans’ Garden sells olive oil from a family grove in Türkiye to tables in Oregon, on a Wix
        storefront the family runs themselves. The site has to do two jobs at once: convince a
        gift buyer that a bottle is worth $30, and give a restaurant a way in that does not pass
        through a checkout.
      </p>

      <div className="hg-intent">
        <div>
          <span className="hg-label">Intent</span>
          <p>
            Move a producer known locally into a national direct storefront, with a second door
            for trade, without adding a marketing team to operate it.
          </p>
        </div>
        <div>
          <span className="hg-label">Constraint</span>
          <p>
            Wix, self-managed. Every section had to be a block the family can edit after a harvest,
            not a custom layout that needs a developer.
          </p>
        </div>
      </div>

      <div className="hg-pains">
        {pains.map((p) => (
          <article key={p.n}>
            <span className="hg-n">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>

      <div className="hg-doors">
        <span className="hg-label">Two doors, one storefront</span>
        <div className="hg-door-grid">
          {doors.map((d) => (
            <article key={d.name} className={`hg-door is-${d.name.toLowerCase()}`}>
              <span className="hg-door-tag">{d.tag}</span>
              <h3>{d.name}</h3>
              <p className="hg-door-who">{d.who}</p>
              <ul>
                {d.needs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <div className="hg-path">
                {d.path.map((s, i) => (
                  <span key={s}>
                    {s}
                    {i < d.path.length - 1 && <em>→</em>}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="hg-bottle">
        <div className="hg-bottle-copy">
          <span className="hg-label">What the label has to prove</span>
          <p>
            The product page carries the whole argument: a dated harvest, a named method, a
            family behind it, and a size that matches the occasion. The price is the last line,
            not the first.
          </p>
        </div>
        <dl className="hg-spec">
          {bottle.map((row) => (
            <div key={row.k}>
              <dt>{row.k}</dt>
              <dd>{row.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hg-shelf">
        <div className="hg-shelf-head">
          <span className="hg-label">The shelf as published</span>
          <span className="hg-shelf-note">Free shipping from $100</span>
        </div>
        <div className="hg-shelf-grid">
          {shelf.map((p) => (
            <article key={p.name}>
              <span className="hg-kind">{p.kind}</span>
              <h4>{p.name}</h4>
              <span className="hg-price">{p.price}</span>
            </article>
          ))}
        </div>
        <p className="ex-note">
          Three $8 blends next to a $30 bottle is a basket strategy, not a catalog: two blends and
          a bottle clear the shipping threshold that one bottle cannot reach alone.
        </p>
      </div>

      <div className="hg-map">
        <span className="hg-label">Published information architecture</span>
        <div className="hg-map-grid">
          {sitemap.map((s) => (
            <article key={s.page}>
              <h4>{s.page}</h4>
              <p>{s.job}</p>
              <em>{s.items}</em>
            </article>
          ))}
        </div>
      </div>

      <div className="hg-journey">
        <span className="hg-label">The retail journey</span>
        <ol>
          {retailJourney.map((j, i) => (
            <li key={j.step}>
              <span className="hg-j-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4>{j.step}</h4>
                <p>{j.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
