import bcrypt from "bcryptjs";
import { PrismaClient, Role, TicketPriority, TicketStatus, IncidentSeverity, IncidentStatus, NotificationStatus } from "@prisma/client";

const prisma = new PrismaClient();

const daysAgo = (days: number, hour = 9, minute = 15) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date;
};

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.ticketComment.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.incident.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.knowledgeBaseArticle.deleteMany();
  await prisma.user.deleteMany();
  await prisma.department.deleteMany();

  const departments = await Promise.all([
    prisma.department.create({ data: { name: "Customer Operations", costCenter: "CO-140" } }),
    prisma.department.create({ data: { name: "Billing Systems", costCenter: "FIN-082" } }),
    prisma.department.create({ data: { name: "Platform Reliability", costCenter: "ENG-311" } }),
    prisma.department.create({ data: { name: "Workplace IT", costCenter: "IT-044" } }),
    prisma.department.create({ data: { name: "Trust and Safety", costCenter: "RISK-210" } })
  ]);

  const passwordHash = await bcrypt.hash("SupportHub!2026", 12);
  const [maya, jonas, priya, erik, lena] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Maya Lindholm",
        email: "maya.lindholm@northstar.example",
        role: Role.ADMIN,
        passwordHash,
        departmentId: departments[2].id,
        lastLoginAt: daysAgo(0, 8, 42)
      }
    }),
    prisma.user.create({
      data: {
        name: "Jonas Keller",
        email: "jonas.keller@northstar.example",
        role: Role.OPERATIONS_MANAGER,
        passwordHash,
        departmentId: departments[0].id,
        lastLoginAt: daysAgo(1, 17, 6)
      }
    }),
    prisma.user.create({
      data: {
        name: "Priya Desai",
        email: "priya.desai@northstar.example",
        role: Role.SUPPORT_LEAD,
        passwordHash,
        departmentId: departments[0].id,
        lastLoginAt: daysAgo(0, 10, 3)
      }
    }),
    prisma.user.create({
      data: {
        name: "Erik Nyberg",
        email: "erik.nyberg@northstar.example",
        role: Role.AGENT,
        passwordHash,
        departmentId: departments[1].id,
        lastLoginAt: daysAgo(4, 15, 50)
      }
    }),
    prisma.user.create({
      data: {
        name: "Lena Ortiz",
        email: "lena.ortiz@northstar.example",
        role: Role.VIEWER,
        active: false,
        passwordHash,
        departmentId: departments[3].id,
        lastLoginAt: daysAgo(72, 11, 20)
      }
    })
  ]);

  const ticketRows = [
    {
      ticketNumber: "SH-01047",
      title: "Payroll export missing 18 contractors from April close",
      customer: "Finance Operations",
      category: "Payroll integration",
      priority: TicketPriority.URGENT,
      status: TicketStatus.IN_PROGRESS,
      departmentId: departments[1].id,
      assigneeId: erik.id,
      createdAt: daysAgo(3, 8, 21),
      slaDueAt: daysAgo(1, 14, 0),
      firstResponseAt: daysAgo(3, 8, 36)
    },
    {
      ticketNumber: "SH-01048",
      title: "Slack alert channel still posts resolved incident reminders",
      customer: "Platform Reliability",
      category: "Notifications",
      priority: TicketPriority.MEDIUM,
      status: TicketStatus.WAITING_ON_VENDOR,
      departmentId: departments[2].id,
      assigneeId: maya.id,
      createdAt: daysAgo(10, 13, 5),
      slaDueAt: daysAgo(7, 18, 0),
      firstResponseAt: daysAgo(10, 13, 44)
    },
    {
      ticketNumber: "SH-01049",
      title: "SSO group sync skipped Stockholm warehouse users",
      customer: "Workplace IT",
      category: "Identity access",
      priority: TicketPriority.HIGH,
      status: TicketStatus.TRIAGED,
      departmentId: departments[3].id,
      assigneeId: priya.id,
      createdAt: daysAgo(1, 16, 10),
      slaDueAt: daysAgo(0, 16, 10)
    },
    {
      ticketNumber: "SH-01050",
      title: "Refund approval spreadsheet has duplicate escalation rows",
      customer: "Customer Operations",
      category: "Back office tooling",
      priority: TicketPriority.LOW,
      status: TicketStatus.ARCHIVED,
      departmentId: departments[0].id,
      assigneeId: jonas.id,
      createdAt: daysAgo(41, 9, 45),
      slaDueAt: daysAgo(39, 17, 0),
      resolvedAt: daysAgo(37, 12, 11),
      archivedAt: daysAgo(30, 9, 0),
      firstResponseAt: daysAgo(41, 10, 5)
    },
    {
      ticketNumber: "SH-01051",
      title: "Manual review queue stuck after Trust rules deployment",
      customer: "Trust and Safety",
      category: "Moderation queue",
      priority: TicketPriority.HIGH,
      status: TicketStatus.WAITING_ON_CUSTOMER,
      departmentId: departments[4].id,
      assigneeId: priya.id,
      createdAt: daysAgo(6, 7, 58),
      slaDueAt: daysAgo(4, 17, 30),
      firstResponseAt: daysAgo(6, 8, 12)
    },
    {
      ticketNumber: "SH-01052",
      title: "Cancelled request for temporary VPN bypass",
      customer: "Field Sales",
      category: "Network access",
      priority: TicketPriority.MEDIUM,
      status: TicketStatus.CANCELLED,
      departmentId: departments[3].id,
      assigneeId: null,
      createdAt: daysAgo(18, 12, 2),
      slaDueAt: daysAgo(17, 12, 2)
    }
  ];

  const tickets = [];
  for (const ticket of ticketRows) {
    tickets.push(await prisma.ticket.create({ data: ticket }));
  }

  await prisma.ticketComment.createMany({
    data: [
      {
        ticketId: tickets[0].id,
        authorId: erik.id,
        body: "Export job retried twice. The missing rows all share legacy contractor_type=external_vendor.",
        internal: true,
        createdAt: daysAgo(2, 10, 15)
      },
      {
        ticketId: tickets[1].id,
        authorId: maya.id,
        body: "Vendor says the webhook replay is expected. Asked them to confirm why archived incident IDs are still included.",
        internal: true,
        createdAt: daysAgo(9, 15, 20)
      },
      {
        ticketId: tickets[4].id,
        authorId: priya.id,
        body: "Customer team paused rule rollout. Waiting for the rejected item sample from Tuesday evening.",
        internal: false,
        createdAt: daysAgo(5, 8, 4)
      }
    ]
  });

  await prisma.incident.createMany({
    data: [
      {
        reference: "INC-2026-0031",
        title: "Billing webhook backlog delayed renewal receipts",
        severity: IncidentSeverity.SEV2,
        status: IncidentStatus.MONITORING,
        departmentId: departments[1].id,
        commander: "Maya Lindholm",
        startedAt: daysAgo(2, 4, 33),
        summary: "Webhook worker fell behind after a malformed payload bypassed the retry cap.",
        publicUpdate: "Receipts are sending again. Billing is monitoring delayed renewals before closing the incident."
      },
      {
        reference: "INC-2026-0026",
        title: "EU search cluster CPU saturation",
        severity: IncidentSeverity.SEV3,
        status: IncidentStatus.RESOLVED,
        departmentId: departments[2].id,
        commander: "Jonas Keller",
        startedAt: daysAgo(24, 22, 18),
        resolvedAt: daysAgo(24, 23, 41),
        summary: "A heavy audit export query pinned two search nodes. Rate limits were tightened after recovery.",
        publicUpdate: "Search latency returned to normal at 23:41 CEST."
      },
      {
        reference: "INC-2026-0022",
        title: "Office badge import suspected duplicate feed",
        severity: IncidentSeverity.SEV4,
        status: IncidentStatus.CANCELLED,
        departmentId: departments[3].id,
        commander: "Priya Desai",
        startedAt: daysAgo(53, 6, 12),
        cancelledAt: daysAgo(53, 6, 47),
        summary: "Cancelled after facilities confirmed the feed was a planned dry run, not production traffic.",
        publicUpdate: "No customer or employee impact."
      }
    ]
  });

  await prisma.notification.createMany({
    data: [
      {
        channel: "slack",
        recipient: "#ops-billing",
        subject: "Billing webhook backlog moved to monitoring",
        status: NotificationStatus.SENT,
        retryCount: 1,
        scheduledFor: daysAgo(1, 9, 10),
        sentAt: daysAgo(1, 9, 12)
      },
      {
        channel: "email",
        recipient: "trust-escalations@northstar.example",
        subject: "Manual review queue waiting for sample export",
        status: NotificationStatus.FAILED,
        retryCount: 3,
        lastError: "SMTP 451 temporary local problem after 3 attempts",
        scheduledFor: daysAgo(2, 16, 30)
      },
      {
        channel: "pagerduty",
        recipient: "platform-primary",
        subject: "Search CPU warning threshold breached",
        status: NotificationStatus.ARCHIVED,
        retryCount: 0,
        scheduledFor: daysAgo(24, 22, 23),
        sentAt: daysAgo(24, 22, 24)
      },
      {
        channel: "slack",
        recipient: "#customer-ops",
        subject: "Refund approval backlog remains above target",
        status: NotificationStatus.ACKNOWLEDGED,
        retryCount: 0,
        scheduledFor: daysAgo(8, 11, 0),
        sentAt: daysAgo(8, 11, 0)
      }
    ]
  });

  await prisma.knowledgeBaseArticle.createMany({
    data: [
      {
        slug: "billing-webhook-retry-runbook",
        title: "Billing webhook retry runbook",
        category: "Billing Systems",
        summary: "Steps for replaying stuck renewal receipt jobs without double-sending customer emails.",
        body: "Check retry_count first, confirm the message key, then replay batches of 100 from the failed queue. Stop if duplicate receipt warnings appear in audit logs.",
        published: true,
        staleAfter: daysAgo(-35),
        updatedBy: "Maya Lindholm",
        createdAt: daysAgo(118)
      },
      {
        slug: "manual-review-queue-escalation",
        title: "Manual review queue escalation checklist",
        category: "Trust and Safety",
        summary: "Checklist used when moderation queues stop draining after rules deployments.",
        body: "Compare rule version, queue depth, and rejected item samples. Escalate to Trust Engineering if the oldest item age is above 90 minutes.",
        published: true,
        staleAfter: daysAgo(-70),
        updatedBy: "Priya Desai",
        createdAt: daysAgo(64)
      },
      {
        slug: "warehouse-sso-group-sync",
        title: "Warehouse SSO group sync notes",
        category: "Workplace IT",
        summary: "Draft notes for warehouse group membership repairs after HRIS imports.",
        body: "This article is intentionally unpublished until the HRIS owner confirms which worker_type values should map to badge-only access.",
        published: false,
        updatedBy: "Erik Nyberg",
        createdAt: daysAgo(9)
      }
    ]
  });

  await prisma.auditLog.createMany({
    data: [
      {
        actorId: maya.id,
        action: "incident.status_changed",
        entityType: "Incident",
        entityId: "INC-2026-0031",
        ipAddress: "10.42.18.34",
        metadata: { from: "MITIGATING", to: "MONITORING", note: "worker backlog below 200" },
        createdAt: daysAgo(1, 9, 9)
      },
      {
        actorId: erik.id,
        action: "ticket.comment_added",
        entityType: "Ticket",
        entityId: "SH-01047",
        ipAddress: "10.42.21.88",
        metadata: { internal: true, mentioned: ["billing-platform"] },
        createdAt: daysAgo(2, 10, 15)
      },
      {
        actorId: jonas.id,
        action: "notification.retry_failed",
        entityType: "Notification",
        entityId: "trust-escalations-email",
        ipAddress: "10.42.12.9",
        metadata: { retryCount: 3, error: "SMTP 451 temporary local problem" },
        createdAt: daysAgo(2, 16, 36)
      },
      {
        actorId: lena.id,
        action: "user.deactivated",
        entityType: "User",
        entityId: lena.id,
        ipAddress: "10.42.8.77",
        metadata: { reason: "contract ended", source: "scheduled access review" },
        createdAt: daysAgo(71, 12, 0)
      }
    ]
  });

  console.log("Seeded SupportHub with realistic operations data.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
