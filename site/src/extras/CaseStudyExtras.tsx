import type { Project } from "../App";
import MoonLifeExtras from "./MoonLifeExtras";
import PrivatePlatesExtras from "./PrivatePlatesExtras";
import JumperZhangExtras from "./JumperZhangExtras";
import InPlusOneExtras from "./InPlusOneExtras";
import "../extras.css";

export default function CaseStudyExtras({ project }: { project: Project }) {
  if (project.page === "moonlifelabs") return <MoonLifeExtras />;
  if (project.page === "privateplates") return <PrivatePlatesExtras />;
  if (project.page === "jumperzhang") return <JumperZhangExtras />;
  if (project.page === "inplus") return <InPlusOneExtras />;
  return null;
}
