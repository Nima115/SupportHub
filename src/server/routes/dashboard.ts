import { Router } from "express";
import { IncidentStatus, NotificationStatus, TicketStatus } from "@prisma/client";
import { requireAuth } from "../auth";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);

router.get("/summary", async (_req, res, next) => {
  try {
    const now = new Date();
    const [
      openTickets,
      staleTickets,
      activeIncidents,
      failedNotifications,
      recentAudit,
      queueDepth
    ] = await Promise.all([
      prisma.ticket.count({
        where: { status: { notIn: [TicketStatus.RESOLVED, TicketStatus.ARCHIVED, TicketStatus.CANCELLED] } }
      }),
      prisma.ticket.count({
        where: {
          slaDueAt: { lt: now },
          status: { notIn: [TicketStatus.RESOLVED, TicketStatus.ARCHIVED, TicketStatus.CANCELLED] }
        }
      }),
      prisma.incident.count({
        where: { status: { in: [IncidentStatus.INVESTIGATING, IncidentStatus.MITIGATING, IncidentStatus.MONITORING] } }
      }),
      prisma.notification.count({ where: { status: NotificationStatus.FAILED } }),
      prisma.auditLog.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        include: { actor: { select: { name: true, email: true } } }
      }),
      prisma.notification.groupBy({
        by: ["status"],
        _count: { status: true }
      })
    ]);

    res.json({
      data: {
        openTickets,
        staleTickets,
        activeIncidents,
        failedNotifications,
        notificationQueue: queueDepth.map((row) => ({
          status: row.status,
          count: row._count.status
        })),
        recentAudit
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/ticket-aging", async (_req, res, next) => {
  try {
    const tickets = await prisma.ticket.findMany({
      where: {
        status: { notIn: [TicketStatus.RESOLVED, TicketStatus.ARCHIVED, TicketStatus.CANCELLED] }
      },
      select: {
        ticketNumber: true,
        title: true,
        priority: true,
        status: true,
        createdAt: true,
        slaDueAt: true,
        department: { select: { name: true } }
      },
      orderBy: { createdAt: "asc" },
      take: 25
    });

    res.json({ data: tickets });
  } catch (error) {
    next(error);
  }
});

export default router;
