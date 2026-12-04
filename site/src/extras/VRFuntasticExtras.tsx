import "./vrfuntastic.css";

const filters = ["All games", "Shooting", "Roller coasters", "Adventure", "Horror & thrill", "Fantasy & cartoon"];

const games = [
  { name: "Minecraft Roller Coaster", cat: "Roller coasters" },
  { name: "Water Splash Adventure", cat: "Roller coasters" },
  { name: "Super Mario Adventure", cat: "Adventure" },
  { name: "Gamma Bear’s Happy World", cat: "Fantasy & cartoon" },
  { name: "Dungean Rampage", cat: "Roller coasters" },
  { name: "The Lost Empire Atlantis", cat: "Shooting" },
  { name: "Mummy", cat: "Shooting" },
  { name: "Yangzte River (CJ7)", cat: "Shooting" },
  { name: "Future Terminator 2", cat: "Shooting" },
  { name: "Zombie Master", cat: "Horror & thrill" },
  { name: "Future Terminator", cat: "Shooting" },
  { name: "Mid Autumn Festival", cat: "Fantasy & cartoon" },
  { name: "Dread Eye", cat: "Horror & thrill" },
  { name: "Adventures", cat: "Adventure" },
  { name: "Dream Dance", cat: "Fantasy & cartoon" },
  { name: "Eagle in Nature", cat: "Adventure" },
  { name: "Crazy Racing", cat: "Fantasy & cartoon" },
  { name: "Enemy Mine", cat: "Shooting" },
  { name: "Birdy King Land", cat: "Fantasy & cartoon" },
  { name: "Dragon Fly", cat: "Fantasy & cartoon" },
];

const pains = [
  {
    n: "01",
    title: "Twenty experiences with names that explain nothing.",
    text: "“Yangzte River (CJ7)”, “Dungean Rampage”, “Mid Autumn Festival”. A parent choosing for a seven-year-old has no way to know which one is gentle and which one is horror.",
    fix: "Six filters, plus a comfort tag on every tile",
  },
  {
    n: "02",
    title: "One person books for five.",
    text: "The person booking is deciding for a group: who is playing, what time suits everyone, and whether the youngest can join. The page had to make that group decision in one screen.",
    fix: "Party size and time slot inside the booking form",
  },
  {
    n: "03",
    title: "Two venues, two sets of hours.",
    text: "Granville Island on the second floor, Guildford Town Centre with 12–9 on weekdays. Visitors were calling to ask which location had the game they wanted.",
    fix: "Location cards with hours and a map link",
  },
  {
    n: "04",
    title: "The booking form only understood today.",
    text: "Planning a Saturday birthday on Wednesday had no path: the form opened on today’s date with today’s slots, so the booking became an email instead.",
    fix: "A date-aware booking path for future visits",
  },
];

const venues = [
  {
    name: "Kids Market Vancouver",
    where: "Granville Island · 2nd floor",
    hours: "Inside the Kids Market building",
    note: "Family foot traffic, walk-in heavy",
  },
  {
    name: "GOBO VR",
    where: "10355 152 St · Guildford Town Centre",
    hours: "Mon–Fri 12–9 · Sat 11–9 · Sun 11–6:30",
    note: "Mall hours, evening peak",
  },
];

const booking = [
  { field: "Full name", type: "Text" },
  { field: "Email", type: "Text" },
  { field: "Phone", type: "Text" },
  { field: "Players", type: "1 · 2 · 3 · 4 · 5+", split: true },
  { field: "Preferred time", type: "Hourly, 10:00–18:00", split: true },
  { field: "Experience", type: "Any · VR · Bumper cars" },
  { field: "Notes", type: "Optional" },
];

const path = [
  { step: "01", t: "Home", d: "Hero, book today, gift card" },
  { step: "02", t: "Library", d: "20 tiles, six filters" },
  { step: "03", t: "Detail", d: "One game, one promise" },
  { step: "04", t: "Book", d: "Party, time, experience" },
  { step: "05", t: "Arrive", d: "Confirmation, venue, hours" },
];

export default function VRFuntasticExtras() {
  return (
    <section className="case-section ex-block ex-vr">
      <div className="section-kicker">
        <span className="tiny-square" /> DEEP DIVE / ARCADE ARCHITECTURE
      </div>
      <h2>
        Twenty worlds, one screen.
        <br />
        <span className="serif">Booked before you arrive.</span>
      </h2>
      <p className="ex-lede">
        VR Funtastic World runs two venues in Vancouver and sells a library of twenty VR
        experiences, a bumper-car ride card and gift cards. The site’s real job is not to look
        futuristic. It is to let one person decide for a group of five, in under a minute, and
        arrive with a time slot instead of a question.
      </p>

      <div className="vr-stats">
        <div>
          <strong>20</strong>
          <span>experiences</span>
        </div>
        <div>
          <strong>6</strong>
          <span>categories</span>
        </div>
        <div>
          <strong>2</strong>
          <span>venues</span>
        </div>
        <div>
          <strong>3</strong>
          <span>ways to buy</span>
        </div>
      </div>

      <div className="vr-pains">
        {pains.map((p) => (
          <article key={p.n}>
            <span className="vr-n">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <span className="vr-fix">{p.fix}</span>
          </article>
        ))}
      </div>

      <div className="vr-screen">
        <div className="vr-screen-bar">
          <span className="vr-dot" />
          <span className="vr-dot" />
          <span className="vr-dot" />
          <em>vrfuntasticworld.com / games</em>
        </div>
        <div className="vr-chips">
          {filters.map((f, i) => (
            <span key={f} className={i === 0 ? "is-on" : ""}>
              {f}
            </span>
          ))}
        </div>
        <div className="vr-tiles">
          {games.slice(0, 12).map((g) => (
            <article key={g.name}>
              <span className="vr-cat">{g.cat}</span>
              <h4>{g.name}</h4>
            </article>
          ))}
        </div>
        <div className="vr-more">
          <span>+ 8 more in the library</span>
          <em>Every tile carries its category, so “gentle” and “horror” are never one scroll apart</em>
        </div>
      </div>

      <div className="vr-book">
        <div className="vr-book-form">
          <span className="vr-label">The booking modal</span>
          <h3>Book today’s session</h3>
          <div className="vr-fields">
            {booking.map((b) => (
              <div key={b.field} className={b.split ? "is-split" : ""}>
                <label>{b.field}</label>
                <span>{b.type}</span>
              </div>
            ))}
          </div>
          <div className="vr-submit">Submit today’s booking</div>
        </div>
        <div className="vr-book-note">
          <span className="vr-label">Why it works</span>
          <ul>
            <li>Seven fields, no account, no calendar widget to learn.</li>
            <li>Party size and hourly slots answer the group question in one pass.</li>
            <li>Experience type lets a walk-in book without choosing a game first.</li>
          </ul>
          <span className="vr-label vr-label-gap">Where it stops</span>
          <ul>
            <li>Today only: future dates fall back to email.</li>
            <li>No confirmation of what the price includes.</li>
            <li>Ride card and gift card sit outside the booking flow.</li>
          </ul>
        </div>
      </div>

      <div className="vr-venues">
        <span className="vr-label">Two doors, two audiences</span>
        <div className="vr-venue-grid">
          {venues.map((v) => (
            <article key={v.name}>
              <h3>{v.name}</h3>
              <p className="vr-where">{v.where}</p>
              <p className="vr-hours">{v.hours}</p>
              <span>{v.note}</span>
            </article>
          ))}
          <article className="vr-card">
            <h3>10-ride card</h3>
            <p className="vr-where">Bumper cars · shareable</p>
            <p className="vr-hours">No expiration date</p>
            <span>Paid through a Clover widget, outside the site</span>
          </article>
        </div>
      </div>

      <div className="vr-path">
        <span className="vr-label">The path the page had to shorten</span>
        <div className="vr-track">
          {path.map((p) => (
            <div key={p.step}>
              <span className="vr-step">{p.step}</span>
              <h4>{p.t}</h4>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
