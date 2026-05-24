import {
  Activity,
  Bell,
  BookOpen,
  ClipboardList,
  History,
  LayoutDashboard,
  RadioTower,
  ShieldCheck,
  TriangleAlert
} from "lucide-react";
import { auditLog, incidents, knowledge, metrics, notifications, tickets } from "@/lib/operations-data";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Tickets", icon: ClipboardList },
  { label: "Incidents", icon: RadioTower },
  { label: "Notifications", icon: Bell },
  { label: "Audit", icon: History },
  { label: "Knowledge", icon: BookOpen }
];

export default function Home() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <strong>SupportHub</strong>
          <span>Northstar Internal Ops</span>
        </div>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} className={item.active ? "active" : ""} href="#">
                <Icon size={17} />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="side-note">
          <span>Environment</span>
          <strong>Production EU</strong>
          <span>Last API sync: 09:12 CEST</span>
        </div>
      </aside>

      <main className="main">
        <section className="topbar">
          <div>
            <h1>Operations dashboard</h1>
            <p>
              Support tickets, incidents, notifications, and audit activity in one place for the
              morning operations review.
            </p>
          </div>

          <div className="operator">
            <span>Signed in as</span>
            <strong>Maya Lindholm</strong>
            <span>Admin, Platform Reliability</span>
          </div>
        </section>

        <section className="grid metrics" aria-label="Operational metrics">
          {metrics.map((metric) => (
            <article className={`metric metric-${metric.tone}`} key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.note}</small>
            </article>
          ))}
        </section>

        <section className="grid work-grid">
          <TicketTable />
          <IncidentPanel />
        </section>

        <section className="grid lower-grid">
          <NotificationPanel />
          <AuditPanel />
          <KnowledgePanel />
        </section>
      </main>
    </div>
  );
}

function TicketTable() {
  return (
    <section className="table-panel">
      <div className="panel-header padded">
        <div>
          <h2>Ticket queue</h2>
          <span>Prioritized by SLA risk and operational impact</span>
        </div>
        <button className="icon-button" aria-label="Review stale tickets" title="Review stale tickets">
          <TriangleAlert size={18} />
        </button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Customer</th>
              <th>Owner</th>
              <th>Priority</th>
              <th>Status</th>
              <th>SLA</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <strong>{ticket.id}</strong>
                  <span>{ticket.title}</span>
                </td>
                <td>
                  {ticket.customer}
                  <small>{ticket.category}</small>
                </td>
                <td>
                  {ticket.owner}
                  <small>{ticket.department}</small>
                </td>
                <td>
                  <span className={`priority-pill ${ticket.priority}`}>{ticket.priority}</span>
                </td>
                <td>
                  <span className="status-pill">{ticket.status}</span>
                </td>
                <td>
                  {ticket.sla}
                  <small>{ticket.age} old</small>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function IncidentPanel() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Incidents</h2>
          <span>Open command rooms</span>
        </div>
        <Activity size={20} />
      </div>

      <div className="incident-list">
        {incidents.map((incident) => (
          <article key={incident.reference} className="incident-row">
            <div>
              <strong>{incident.reference}</strong>
              <h3>{incident.title}</h3>
              <p>{incident.update}</p>
            </div>
            <div className="incident-meta">
              <span className={`severity-pill ${incident.severity}`}>{incident.severity}</span>
              <span className="status-pill">{incident.status}</span>
              <small>{incident.commander}</small>
              <small>{incident.started}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function NotificationPanel() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Notifications</h2>
          <span>Recent delivery outcomes</span>
        </div>
        <Bell size={20} />
      </div>

      <div className="stack">
        {notifications.map((item) => (
          <article className="compact-row" key={`${item.channel}-${item.recipient}`}>
            <div>
              <strong>{item.subject}</strong>
              <span>{item.channel} to {item.recipient}</span>
              <small>{item.lastError}</small>
            </div>
            <div>
              <span className={`status-pill ${item.status}`}>{item.status}</span>
              <small>{item.retries} retries</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AuditPanel() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Audit trail</h2>
          <span>Last controlled changes</span>
        </div>
        <ShieldCheck size={20} />
      </div>

      <div className="timeline">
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
  );
}

function KnowledgePanel() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Knowledge base</h2>
          <span>Runbooks and draft notes</span>
        </div>
        <BookOpen size={20} />
      </div>

      <div className="stack">
        {knowledge.map((article) => (
          <article className="compact-row" key={article.title}>
            <div>
              <strong>{article.title}</strong>
              <span>{article.category}</span>
              <small>{article.owner}</small>
            </div>
            <div>
              <span className="status-pill">{article.status}</span>
              <small>{article.freshness}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
