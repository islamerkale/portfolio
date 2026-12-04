import { publicAsset } from "../publicAsset";
const nav = ["Home", "About", "Collections", "Shop", "Contact"];

const homeChildren = [
  "Hero",
  "Men & Woman",
  "Collections",
  "Media",
  "Social media",
  "Email subscribe",
];

const currencies = ["USD", "EURO", "CAD", "INR", "THB", "PKR", "GBP"];

const socials = ["Instagram", "YouTube"];

export default function JumperZhangExtras() {
  return (
    <section className="case-section ex-block ex-jumper">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / INFORMATION ARCHITECTURE
      </div>
      <h2>
        A couture house needs
        <br />
        <span className="serif">a wardrobe, not a warehouse.</span>
      </h2>
      <p className="ex-lede">
        Haute couture lives on imagery and scarcity. The structure behind it had to stay quiet:
        five top-level destinations, one long editorial home page, and every utility tucked into a
        side rail so the collections never compete with chrome.
      </p>

      <div className="ex-spec">
        <div className="ex-spec-bar">
          <span>jumperzhang.ca</span>
          <span>information architecture / v1</span>
        </div>

        <div className="ex-spec-body">
          <div className="ex-spec-main">
            <span className="ex-spec-label">Primary navigation</span>
            <div className="ex-spec-nav">
              {nav.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="ex-spec-tree">
              <div className="ex-tree-root">
                <span>Home</span>
                <em>Long-form editorial page</em>
              </div>
              <div className="ex-tree-branch">
                {homeChildren.map((child, index) => (
                  <div key={child} className="ex-tree-node">
                    <span className="ex-tree-index">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4>{child}</h4>
                      {child === "Media" || child === "Social media" ? (
                        <p>Feeds Instagram and YouTube</p>
                      ) : (
                        <p>Section anchor inside the home page</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="ex-spec-rail">
            <div className="ex-rail-block">
              <span className="ex-spec-label">Currency</span>
              <div className="ex-chip-grid">
                {currencies.map((item) => (
                  <em key={item}>{item}</em>
                ))}
              </div>
            </div>
            <div className="ex-rail-block">
              <span className="ex-spec-label">Socials</span>
              <div className="ex-chip-grid">
                {socials.map((item) => (
                  <em key={item}>{item}</em>
                ))}
              </div>
            </div>
            <div className="ex-rail-block">
              <span className="ex-spec-label">Access</span>
              <div className="ex-admin-flow">
                <span className="ex-admin-login">Login</span>
                <span className="ex-admin-line" />
                <span className="ex-admin-target">Wix admin</span>
              </div>
              <p className="ex-rail-note">
                Client-side editing stays inside Wix, so the studio can publish a new collection
                without touching the layout.
              </p>
            </div>
          </aside>
        </div>

        <div className="ex-spec-foot">
          <span>Global currency switcher on every product view</span>
          <span>Social content doubles as merchandising</span>
          <span>Single admin entry point</span>
        </div>
      </div>
      <figure className="ex-figure">
        <img src={publicAsset("images/jumper-mockup.jpg")} alt="Jumper Zhang website mockup" loading="lazy" />
        <figcaption>The collections in context, across devices.</figcaption>
      </figure>
    </section>
  );
}
