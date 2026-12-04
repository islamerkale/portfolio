import type { Project } from "../App";
import MoonLifeExtras from "./MoonLifeExtras";
import PrivatePlatesExtras from "./PrivatePlatesExtras";
import JumperZhangExtras from "./JumperZhangExtras";
import InPlusOneExtras from "./InPlusOneExtras";
import LivolabExtras from "./LivolabExtras";
import HansGardenExtras from "./HansGardenExtras";
import VRFuntasticExtras from "./VRFuntasticExtras";
import OakExtras from "./OakExtras";
import DCTicketExtras from "./DCTicketExtras";
import "../extras.css";

export default function CaseStudyExtras({ project }: { project: Project }) {
  if (project.page === "moonlifelabs") return <MoonLifeExtras />;
  if (project.page === "privateplates") return <PrivatePlatesExtras />;
  if (project.page === "jumperzhang") return <JumperZhangExtras />;
  if (project.page === "inplus") return <InPlusOneExtras />;
  if (project.page === "livolab") return <LivolabExtras />;
  if (project.page === "hansgarden") return <HansGardenExtras />;
  if (project.page === "vrfuntastic") return <VRFuntasticExtras />;
  if (project.page === "oak") return <OakExtras />;
  if (project.page === "dcticket") return <DCTicketExtras />;
  return null;
}
