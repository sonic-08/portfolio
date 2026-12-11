import type { CaseStudyContent } from "@/content/portfolio";
import { AskSrmExhibit } from "./AskSrmExhibit";
import { DocuFindExhibit, VoiceCommandExhibit, VoiceRagExhibit } from "./CompactExhibits";
import { DevFlowExhibit } from "./DevFlowExhibit";
import { MoleGenesisExhibit } from "./MoleGenesisExhibit";

export interface ProjectExhibitProps {
  project: CaseStudyContent;
  showCaption?: boolean;
}

export function ProjectExhibit({ project, showCaption = true }: ProjectExhibitProps) {
  function renderVisual() {
    switch (project.slug) {
      case "asksrm":
        return <AskSrmExhibit />;
      case "molegenesis":
        return <MoleGenesisExhibit data={project.esolChartData ?? []} />;
      case "devflow":
        return <DevFlowExhibit />;
      case "voice-enabled-rag":
        return <VoiceRagExhibit />;
      case "local-voice-command-recognizer":
        return <VoiceCommandExhibit />;
      case "docufind":
        return <DocuFindExhibit />;
      default:
        return null;
    }
  }

  return (
    <>
      {renderVisual()}
      {showCaption && (
        <div className="exhibit-caption">
          <span className="exhibit-caption__badge">{project.artifactSourceLabel}</span>
          <p className="exhibit-caption__text">{project.artifactCaption}</p>
        </div>
      )}
    </>
  );
}
