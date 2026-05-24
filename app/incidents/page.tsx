import { RadioTower } from "lucide-react";
import { AppShell, PageHeader } from "@/app/components/app-shell";
import { incidents } from "@/lib/operations-data";

export default function IncidentsPage() {
  return (
    <AppShell activePath="/incidents">
      <PageHeader
        title="Incident management"
        description="Command-room status for active and recently handled operational incidents."
      />

      <section className="record-grid">
        {incidents.map((incident) => (
          <article className="record-card" key={incident.reference}>
            <div className="record-title">
              <RadioTower size={20} />
              <div>
                <strong>{incident.reference}</strong>
                <h2>{incident.title}</h2>
              </div>
            </div>
            <p>{incident.update}</p>
            <dl>
              <div>
                <dt>Severity</dt>
                <dd><span className={`severity-pill ${incident.severity}`}>{incident.severity}</span></dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd><span className="status-pill">{incident.status}</span></dd>
              </div>
              <div>
                <dt>Commander</dt>
                <dd>{incident.commander}</dd>
              </div>
              <div>
                <dt>Started</dt>
                <dd>{incident.started}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
