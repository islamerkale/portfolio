import { publicAsset } from "../publicAsset";
const nav = [
  "Home",
  "How it works",
  "Philosophy",
  "Services",
  "About",
  "Catering",
  "Gifting",
  "Blog",
  "Partnership",
  "Contact",
];

const journey = [
  {
    step: "01",
    title: "Hero",
    note: "The first impression: the chef, the craft, the table.",
    outputs: ["Inquire now"],
  },
  {
    step: "02",
    title: "Weekly meal preparation",
    note: "One section, two very different needs.",
    outputs: ["Request a quote", "Corporate catering"],
  },
  {
    step: "03",
    title: "Insights",
    note: "Proof and social validation, right before the ask.",
    outputs: ["Best Google reviews", "Request the quote", "Stay in the loop"],
  },
  {
    step: "04",
    title: "Footer",
    note: "Contact, socials and one last nudge.",
    outputs: ["Instagram", "TikTok"],
  },
];

const trust = [
  { label: "Google reviews", note: "Rating proof lifted into the header and the insights section" },
  { label: "Instagram", note: "The plates, plated" },
  { label: "TikTok", note: "Behind the pass" },
];

const backOffice = [
  {
    title: "Website",
    items: [
      "General",
      "Services",
      "Meal prep",
      "Why us",
      "How it works",
      "About",
      "Testimonials",
      "Catering",
      "Gifting",
      "Google reviews",
      "Moments",
    ],
  },
  { title: "Email marketing", items: ["Dashboards", "Campaigns", "Influencers"] },
  { title: "Settings", items: ["Branding"] },
  { title: "Meal prep", items: [] },
  { title: "Posts", items: [] },
  { title: "Social media", items: [] },
  { title: "Inquiries", items: [] },
  { title: "Subscribers", items: [] },
  { title: "Reports", items: [] },
];

export default function PrivatePlatesExtras() {
  return (
    <section className="case-section ex-block ex-plates">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / SITE MAP &amp; BACK OFFICE
      </div>
      <h2>
        One guest journey.
        <br />
        <span className="serif">One owner&rsquo;s control room.</span>
      </h2>
      <p className="ex-lede">
        Private Plates had to do two jobs at once: feel like a restaurant experience for the guest,
        and behave like a small operations tool for the chef. The site map separates those two
        worlds without letting them drift apart.
      </p>

      <div className="ex-plates-nav">
        <span>Header navigation</span>
        <div>
          {nav.map((item) => (
            <em key={item}>{item}</em>
          ))}
        </div>
      </div>

      <div className="ex-trust">
        {trust.map((item) => (
          <div key={item.label}>
            <span className="ex-trust-star">&#9733;</span>
            <h4>{item.label}</h4>
            <p>{item.note}</p>
          </div>
        ))}
      </div>

      <div className="ex-plates-grid">
        <div className="ex-plates-col">
          <span className="ex-board-title">The guest journey</span>
          <div className="ex-rail">
            {journey.map((step) => (
              <article key={step.step} className="ex-rail-item">
                <span className="ex-rail-step">{step.step}</span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.note}</p>
                  <div className="ex-rail-outputs">
                    {step.outputs.map((output) => (
                      <em key={output}>{output}</em>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="ex-plates-col">
          <span className="ex-board-title">The owner&rsquo;s back office</span>
          <div className="ex-modules">
            {backOffice.map((module) => (
              <article key={module.title} className="ex-module">
                <h4>{module.title}</h4>
                {module.items.length > 0 ? (
                  <p>{module.items.join(" \u00b7 ")}</p>
                ) : (
                  <p className="ex-module-empty">Managed in place</p>
                )}
              </article>
            ))}
          </div>
          <div className="ex-qr">
            <div className="ex-qr-code" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <span key={i} className={i % 3 === 0 || i % 5 === 0 ? "on" : ""} />
              ))}
            </div>
            <div>
              <h4>QR code, printed and shared</h4>
              <p>
                A scan from the table, a menu or an Instagram story opens the quote request
                directly, and every scan lands in the admin as a campaign touchpoint.
              </p>
            </div>
          </div>
        </div>
      </div>
      <figure className="ex-figure">
        <img src={publicAsset("images/private.jpg")} alt="Private Plates website design" loading="lazy" />
        <figcaption>The finished experience, from the home page to the quote request.</figcaption>
      </figure>
    </section>
  );
}
