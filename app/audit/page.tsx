import { ShieldCheck } from "lucide-react";
import { AppShell, PageHeader } from "@/app/components/app-shell";
import { auditLog } from "@/lib/operations-data";

export default function AuditPage() {
  return (
    <AppShell activePath="/audit">
      <PageHeader
        title="Audit log"
        description="Controlled operational changes, user lifecycle events, and retry failures for review."
      />

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Recent audit events</h2>
            <span>Sorted by event time</span>
          </div>
          <ShieldCheck size={20} />
        </div>

        <div className="timeline full-timeline">
          {auditLog.map((entry) => (
            <article key={`${entry.action}-${entry.when}`}>
              <strong>{entry.action}</strong>
              <span>{entry.actor} on {entry.entity}</span>
              <p>{entry.detail}</p>
              <small>{entry.when}</small>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
