import { useMemo, useState } from "react";
import { AiTeammateCard } from "../../components/healthcare";
import {
  Alert,
  Button,
  Card,
  ConfirmationDialog,
  EmptyState,
  Skeleton,
  Tabs,
} from "../../components/ui";
import {
  aiTeamAreaLabels,
  aiTeammates,
  type AiTeamArea,
  type AiTeamPageState,
  type AiTeammate,
} from "../../lib/aiTeamFixtures";
import "./AiCareTeamPage.css";

const areaOrder: AiTeamArea[] = ["patients", "providers", "operations"];

export function AiCareTeamPage({ state = "ready" }: { state?: AiTeamPageState }) {
  const roster = useMemo<AiTeammate[]>(() => (state === "empty" ? [] : aiTeammates), [state]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [hired, setHired] = useState<string[] | null>(null);

  const selected = useMemo(
    () => roster.filter((teammate) => selectedIds.includes(teammate.id)),
    [roster, selectedIds],
  );

  const toggle = (id: string) => {
    setHired(null);
    setSelectedIds((current) => (
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    ));
  };

  const renderList = (area: AiTeamArea | "all") => {
    const visible = area === "all" ? roster : roster.filter((teammate) => teammate.area === area);

    return (
      <ul className="ai-team__list" aria-label={`${area === "all" ? "All" : aiTeamAreaLabels[area]} AI Teammates`}>
        {visible.map((teammate) => (
          <AiTeammateCard
            isSelected={selectedIds.includes(teammate.id)}
            key={teammate.id}
            onToggle={toggle}
            teammate={teammate}
          />
        ))}
      </ul>
    );
  };

  if (state === "loading") {
    return (
      <section className="ai-team" aria-label="AI Care Team loading">
        <Skeleton type="card" />
        <Skeleton type="card" />
      </section>
    );
  }

  if (state === "error") {
    return (
      <Alert
        description="The AI teammate roster could not be loaded. Try again in a moment."
        role="alert"
        title="AI Care Team Could Not Load"
        tone="danger"
      />
    );
  }

  if (state === "permission") {
    return (
      <Alert
        description="Only Plunge Care staff can manage AI teammates. Ask an administrator for access."
        role="alert"
        title="Permission Needed"
        tone="danger"
      />
    );
  }

  return (
    <section className="ai-team" aria-labelledby="ai-team-intro-title">
      <div className="ai-team__intro">
        <h2 id="ai-team-intro-title">Build Your AI Care Team</h2>
        <p>
          Add administrative teammates that handle intake reminders, front desk questions, billing
          explanations, and content drafts, so your licensed providers can focus on care.
        </p>
      </div>

      <Alert
        description="AI teammates never diagnose, prescribe, choose providers, approve licenses, or calculate amounts. Licensed providers and staff make every clinical and approval decision."
        role="note"
        title="Administrative Support Only"
        tone="info"
      />

      {roster.length === 0 ? (
        <EmptyState
          description="No AI teammates are available for your account yet."
          title="No AI Teammates Yet"
        />
      ) : (
        <div className="ai-team__layout">
          <div className="ai-team__roster">
            <Tabs
              tabs={[
                { content: renderList("all"), id: "all", label: "All" },
                ...areaOrder.map((area) => ({
                  content: renderList(area),
                  id: area,
                  label: aiTeamAreaLabels[area],
                })),
              ]}
            />
          </div>

          <Card className="ai-team__summary" title="Your Team">
            <p aria-live="polite" className="ai-team__count">
              {selected.length === 0
                ? "No teammates added yet."
                : `${selected.length} ${selected.length === 1 ? "teammate" : "teammates"} added.`}
            </p>
            {selected.length > 0 ? (
              <ul className="ai-team__chosen">
                {selected.map((teammate) => (
                  <li key={teammate.id}>
                    <strong>{teammate.name}</strong> · {teammate.role}
                  </li>
                ))}
              </ul>
            ) : null}
            <Button
              disabled={selected.length === 0}
              fullWidth
              onClick={() => setConfirmOpen(true)}
              rightIcon="→"
            >
              Hire my team
            </Button>
            {hired ? (
              <Alert
                description={`${hired.join(", ")} saved to this preview. Activation needs a backend connection that is not part of this build.`}
                role="status"
                title="Team Selection Saved"
                tone="success"
              />
            ) : null}
          </Card>
        </div>
      )}

      <ConfirmationDialog
        actionName="hiring your AI team"
        confirmLabel="Confirm hire"
        consequence={`You are about to activate ${selected.map((teammate) => teammate.name).join(", ")}. Teammates only work on administrative tasks and hand every clinical question to a licensed provider.`}
        isOpen={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setHired(selected.map((teammate) => teammate.name));
          setConfirmOpen(false);
        }}
        title="Hire Your AI Team"
      />
    </section>
  );
}
