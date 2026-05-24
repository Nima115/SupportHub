import { Bell, RotateCcw } from "lucide-react";
import { AppShell, PageHeader } from "@/app/components/app-shell";
import { notifications } from "@/lib/operations-data";

export default function NotificationsPage() {
  return (
    <AppShell activePath="/notifications">
      <PageHeader
        title="Notification center"
        description="Delivery history across Slack, email, and PagerDuty with retry counters and failed states."
      />

      <section className="record-grid wide-records">
        {notifications.map((item) => (
          <article className="record-card" key={`${item.channel}-${item.recipient}`}>
            <div className="record-title">
              <Bell size={20} />
              <div>
                <strong>{item.channel} to {item.recipient}</strong>
                <h2>{item.subject}</h2>
              </div>
            </div>
            <dl>
              <div>
                <dt>Status</dt>
                <dd><span className={`status-pill ${item.status}`}>{item.status}</span></dd>
              </div>
              <div>
                <dt>Retries</dt>
                <dd>{item.retries}</dd>
              </div>
              <div>
                <dt>Last error</dt>
                <dd>{item.lastError}</dd>
              </div>
            </dl>
            <button className="quiet-button" type="button">
              <RotateCcw size={16} />
              Queue retry
            </button>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
