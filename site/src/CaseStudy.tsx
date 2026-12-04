import studies from "./case-studies.json";
import type { Project } from "./App";
import "./case-study.css";
import { publicAsset } from "./publicAsset";
import CaseStudyExtras from "./extras/CaseStudyExtras";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={back ? "M20 12H4m6-6-6 6 6 6" : "M5 19 19 5M5 5h14v14"} />
    </svg>
  );
}

export default function CaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const study = studies[project.page as keyof typeof studies];
  const sections = ["Overview", "The challenge", "The process", "The design", "Outcomes"];

  return (
    <main className="case-page">
      <section className="case-hero wrap">
        <div className="case-breadcrumb">
          <a href="#work">
            <Arrow back /> Back to selected work
          </a>
          <span>CASE STUDY / {project.type}</span>
        </div>
        <div className="section-kicker">
          <span className="tiny-square" /> A CLOSER LOOK AT THE WORK
        </div>
        <div className="case-title-row">
          <div>
            <h1>
              {project.name}
              <span className="accent">.</span>
            </h1>
            <p className="serif">{project.subtitle}</p>
          </div>
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="button button-dark">
              Visit live website <Arrow />
            </a>
          )}
        </div>
        <dl className="case-meta">
          <div>
            <dt>MY ROLE</dt>
            <dd>{study.role}</dd>
          </div>
          <div>
            <dt>TIMELINE</dt>
            <dd>{study.timeline}</dd>
          </div>
          <div>
            <dt>TOOLS & PLATFORMS</dt>
            <dd>{study.tools}</dd>
          </div>
          <div>
            <dt>PROJECT TYPE</dt>
            <dd>{project.type}</dd>
          </div>
        </dl>
        <figure
          className={`case-cover ${project.color} ${project.cover ? "case-cover-uploaded" : ""}`}
        >
          <img
            src={publicAsset(`images/${project.image}`)}
            alt={`${project.name} — project design overview`}
          />
          <figcaption>
            <span>THOUGHTFUL DESIGN. MEANINGFUL EXPERIENCES.</span>
            <span>ISLAM ERKALE ↗</span>
          </figcaption>
        </figure>
      </section>

      <div className="case-layout wrap">
        <aside className="case-sidebar">
          <span className="section-kicker">IN THIS CASE STUDY</span>
          <nav aria-label="Case study sections">
            {sections.map((section, index) => (
              <button
                key={section}
                onClick={() =>
                  document
                    .getElementById(`case-section-${index}`)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section}
              </button>
            ))}
          </nav>
          <a href="#work" className="text-link">
            <Arrow back /> All projects
          </a>
        </aside>
        <div className="case-content">
          <section className="case-section" id="case-section-0">
            <div className="section-kicker">
              <span className="tiny-square" /> 01 / OVERVIEW
            </div>
            <h2>
              Starting with
              <br />
              <span className="serif">the bigger picture.</span>
            </h2>
            <p className="case-intro">{study.overview}</p>
          </section>
          <section className="case-section" id="case-section-1">
            <div className="section-kicker">
              <span className="tiny-square" /> 02 / THE CHALLENGE
            </div>
            <h2>
              Finding the friction.
              <br />
              <span className="serif">Making room for better.</span>
            </h2>
            <div className="case-challenges">
              {study.challenges.map((challenge, i) => (
                <article key={challenge.title}>
                  <div className="challenge-number">0{i + 1}</div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.problem}</p>
                  <div className="case-solution">
                    <span className="section-kicker">THE DESIGN RESPONSE</span>
                    <h4>{challenge.solutionTitle}</h4>
                    <p>{challenge.solution}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="case-section" id="case-section-2">
            <div className="section-kicker">
              <span className="tiny-square" /> 03 / THE PROCESS
            </div>
            <h2>
              From asking why
              <br />
              <span className="serif">to figuring out how.</span>
            </h2>
            <div className="case-process">
              {study.process.map((step, i) => (
                <article key={step.title}>
                  <span className="process-number">0{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <CaseStudyExtras project={project} />
          <section className="case-section" id="case-section-3">
            <div className="section-kicker">
              <span className="tiny-square" /> 04 / THE DESIGN
            </div>
            <h2>
              Every detail.
              <br />
              <span className="serif">A little more intentional.</span>
            </h2>
            <div className="case-gallery">
              {study.gallery.map((image, i) => (
                <figure key={image.src}>
                  <div className="case-gallery-image">
                    <img src={publicAsset(image.src)} alt={image.alt} loading="lazy" />
                  </div>
                  <figcaption>
                    <span>{image.alt}</span>
                    <span>FIG. {String(i + 1).padStart(2, "0")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="case-features">
              {study.features.map((feature, i) => (
                <article key={feature.title}>
                  <span className="feature-index">0{i + 1} —</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="case-section" id="case-section-4">
            <div className="section-kicker">
              <span className="tiny-square" /> 05 / OUTCOMES & REFLECTIONS
            </div>
            <h2>
              Beyond the pixels.
              <br />
              <span className="serif">What the work taught me.</span>
            </h2>
            <div className="case-outcomes">
              {study.outcomes.map((outcome) => (
                <div key={outcome.label}>
                  <strong>{outcome.value}</strong>
                  <h3>{outcome.label}</h3>
                  {outcome.detail && <p>{outcome.detail}</p>}
                </div>
              ))}
            </div>
            <p className="case-metrics-note">
              {"outcomeNote" in study
                ? study.outcomeNote
                : `Figures are carried over from the original portfolio case study${
                    project.type.startsWith("Concept")
                      ? " and describe the concept’s reported testing outcomes, not live product performance"
                      : ""
                  }.`}
            </p>
            <h3 className="case-reflection-title">Things I’m taking forward</h3>
            <ul className="case-learnings">
              {study.learnings.map((learning) => (
                <li key={learning}>{learning}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="case-next wrap">
        <div>
          <span className="section-kicker">UP NEXT / ANOTHER PERSPECTIVE</span>
          <a href={`#/work/${nextProject.page}`} className="case-next-link">
            <span>
              {nextProject.name}
              <span className="accent">.</span>
            </span>
            <Arrow />
          </a>
          <p>{nextProject.subtitle}</p>
        </div>
        <a href="#work" className="text-link">
          Back to all work <Arrow back />
        </a>
      </section>
    </main>
  );
}
