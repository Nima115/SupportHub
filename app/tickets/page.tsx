import { Filter, Search, TriangleAlert } from "lucide-react";
import { AppShell, PageHeader } from "@/app/components/app-shell";
import { tickets } from "@/lib/operations-data";

export default function TicketsPage() {
  return (
    <AppShell activePath="/tickets">
      <PageHeader
        title="Ticket queue"
        description="Operational support work grouped by SLA risk, department ownership, and current blockers."
      />

      <section className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <span>Search tickets, customers, or categories</span>
        </div>
        <button className="icon-button" aria-label="Filter tickets" title="Filter tickets">
          <Filter size={18} />
        </button>
        <button className="icon-button" aria-label="Show stale tickets" title="Show stale tickets">
          <TriangleAlert size={18} />
        </button>
      </section>

      <section className="table-panel">
        <div className="panel-header padded">
          <div>
            <h2>Current support tickets</h2>
            <span>Includes stale, partially completed, and vendor-blocked work</span>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Customer</th>
                <th>Department</th>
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
                  <td>{ticket.customer}</td>
                  <td>
                    {ticket.department}
                    <small>{ticket.category}</small>
                  </td>
                  <td>{ticket.owner}</td>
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
    </AppShell>
  );
}
