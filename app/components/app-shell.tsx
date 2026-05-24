import Link from "next/link";
import {
  Bell,
  BookOpen,
  ClipboardList,
  History,
  LayoutDashboard,
  RadioTower
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Tickets", href: "/tickets", icon: ClipboardList },
  { label: "Incidents", href: "/incidents", icon: RadioTower },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Audit", href: "/audit", icon: History },
  { label: "Knowledge", href: "/knowledge", icon: BookOpen }
];

type AppShellProps = {
  activePath: string;
  children: React.ReactNode;
};

export function AppShell({ activePath, children }: AppShellProps) {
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
              <Link
                key={item.href}
                className={activePath === item.href ? "active" : ""}
                href={item.href}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="side-note">
          <span>Environment</span>
          <strong>Production EU</strong>
          <span>Last API sync: 09:12 CEST</span>
        </div>
      </aside>

      <main className="main">{children}</main>
    </div>
  );
}

export function PageHeader({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="operator">
        <span>Signed in as</span>
        <strong>Maya Lindholm</strong>
        <span>Admin, Platform Reliability</span>
      </div>
    </section>
  );
}
