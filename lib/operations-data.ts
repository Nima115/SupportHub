export const metrics = [
  { label: "Open tickets", value: "42", note: "7 past SLA", tone: "red" },
  { label: "Active incidents", value: "3", note: "1 in monitoring", tone: "amber" },
  { label: "Failed notifications", value: "5", note: "oldest retry 38m", tone: "red" },
  { label: "KB articles stale", value: "8", note: "2 security related", tone: "blue" }
];

export const tickets = [
  {
    id: "SH-01047",
    title: "Payroll export missing 18 contractors from April close",
    customer: "Finance Operations",
    department: "Billing Systems",
    category: "Payroll integration",
    owner: "Erik Nyberg",
    priority: "urgent",
    status: "in progress",
    age: "3d 2h",
    sla: "breached yesterday"
  },
  {
    id: "SH-01049",
    title: "SSO group sync skipped Stockholm warehouse users",
    customer: "Workplace IT",
    department: "Workplace IT",
    category: "Identity access",
    owner: "Priya Desai",
    priority: "high",
    status: "triaged",
    age: "22h",
    sla: "due today 16:10"
  },
  {
    id: "SH-01051",
    title: "Manual review queue stuck after Trust rules deployment",
    customer: "Trust and Safety",
    department: "Trust and Safety",
    category: "Moderation queue",
    owner: "Priya Desai",
    priority: "high",
    status: "waiting on customer",
    age: "6d 4h",
    sla: "breached 4d ago"
  },
  {
    id: "SH-01048",
    title: "Slack alert channel still posts resolved incident reminders",
    customer: "Platform Reliability",
    department: "Platform Reliability",
    category: "Notifications",
    owner: "Maya Lindholm",
    priority: "medium",
    status: "waiting on vendor",
    age: "10d",
    sla: "breached 7d ago"
  }
];

export const incidents = [
  {
    reference: "INC-2026-0031",
    title: "Billing webhook backlog delayed renewal receipts",
    severity: "sev2",
    status: "monitoring",
    commander: "Maya Lindholm",
    started: "May 23, 04:33",
    update: "Receipts are sending again. Billing is watching delayed renewals before closure."
  },
  {
    reference: "INC-2026-0030",
    title: "Search indexing lag for EU support notes",
    severity: "sev3",
    status: "mitigating",
    commander: "Jonas Keller",
    started: "May 24, 19:12",
    update: "Reindex is at 74%. Agents can still open ticket records directly."
  },
  {
    reference: "INC-2026-0029",
    title: "Delayed Slack delivery to customer-ops escalation room",
    severity: "sev4",
    status: "investigating",
    commander: "Priya Desai",
    started: "May 24, 08:05",
    update: "Webhook signature is valid. Vendor status page is not yet updated."
  }
];

export const notifications = [
  {
    channel: "email",
    recipient: "trust-escalations@northstar.example",
    subject: "Manual review queue waiting for sample export",
    status: "failed",
    retries: 3,
    lastError: "SMTP 451 temporary local problem after 3 attempts"
  },
  {
    channel: "slack",
    recipient: "#ops-billing",
    subject: "Billing webhook backlog moved to monitoring",
    status: "sent",
    retries: 1,
    lastError: "first attempt timed out"
  },
  {
    channel: "pagerduty",
    recipient: "platform-primary",
    subject: "Search CPU warning threshold breached",
    status: "archived",
    retries: 0,
    lastError: "none"
  }
];

export const auditLog = [
  {
    action: "incident.status_changed",
    actor: "Maya Lindholm",
    when: "Today 09:09",
    entity: "INC-2026-0031",
    detail: "MITIGATING to MONITORING after worker backlog dropped below 200"
  },
  {
    action: "ticket.comment_added",
    actor: "Erik Nyberg",
    when: "Yesterday 10:15",
    entity: "SH-01047",
    detail: "Tagged billing-platform after finding legacy contractor_type values"
  },
  {
    action: "notification.retry_failed",
    actor: "Jonas Keller",
    when: "May 22 16:36",
    entity: "trust-escalations-email",
    detail: "Third SMTP retry failed; escalation remains visible in queue"
  },
  {
    action: "user.deactivated",
    actor: "Lena Ortiz",
    when: "Mar 15 12:00",
    entity: "lena.ortiz",
    detail: "Scheduled access review marked contract ended"
  }
];

export const knowledge = [
  {
    title: "Billing webhook retry runbook",
    category: "Billing Systems",
    status: "Published",
    owner: "Maya Lindholm",
    freshness: "stale in 35 days"
  },
  {
    title: "Manual review queue escalation checklist",
    category: "Trust and Safety",
    status: "Published",
    owner: "Priya Desai",
    freshness: "stale in 70 days"
  },
  {
    title: "Warehouse SSO group sync notes",
    category: "Workplace IT",
    status: "Draft",
    owner: "Erik Nyberg",
    freshness: "waiting on HRIS owner"
  }
];
