import { useId } from "react";
import { Avatar } from "../ui";
import { cn } from "../../lib/cn";
import type { AiTeammate } from "../../lib/aiTeamFixtures";
import "./AiTeammateCard.css";

export interface AiTeammateCardProps {
  isSelected: boolean;
  onToggle: (id: string) => void;
  teammate: AiTeammate;
}

export function AiTeammateCard({ isSelected, onToggle, teammate }: AiTeammateCardProps) {
  const detailsId = useId();

  return (
    <li className={cn("ai-teammate", isSelected && "ai-teammate--selected")}>
      <div className="ai-teammate__row">
        <Avatar decorative initials={teammate.initials} size="lg" />
        <div className="ai-teammate__identity">
          <h3>{teammate.name}</h3>
          <p>{teammate.role}</p>
        </div>
        <button
          aria-label={`${isSelected ? "Remove" : "Add"} ${teammate.name}, ${teammate.role}`}
          aria-pressed={isSelected}
          className="ai-teammate__toggle"
          onClick={() => onToggle(teammate.id)}
          type="button"
        >
          <span aria-hidden="true">{isSelected ? "✓" : "+"}</span>
        </button>
      </div>
      <p className="ai-teammate__summary">{teammate.summary}</p>
      <details className="ai-teammate__details" id={detailsId}>
        <summary>What {teammate.name} Does</summary>
        <ul>
          {teammate.tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
        <p className="ai-teammate__boundary">
          <strong>Boundary:</strong> {teammate.boundary}
        </p>
      </details>
    </li>
  );
}
