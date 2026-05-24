import { Router } from "express";
import { Role, TicketPriority, TicketStatus } from "@prisma/client";
import { z } from "zod";
import { requireAuth, requireRole } from "../auth";
import { ApiError } from "../errors";
import { prisma } from "../prisma";

const router = Router();

const ticketSchema = z.object({
  title: z.string().min(6),
  customer: z.string().min(2),
  category: z.string().min(2),
  priority: z.nativeEnum(TicketPriority).default(TicketPriority.MEDIUM),
  status: z.nativeEnum(TicketStatus).default(TicketStatus.NEW),
  departmentId: z.string().min(1),
  assigneeId: z.string().optional(),
  slaDueAt: z.coerce.date()
});

router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const status = req.query.status as TicketStatus | undefined;
    const staleOnly = req.query.stale === "true";

    const tickets = await prisma.ticket.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(staleOnly
          ? {
              slaDueAt: { lt: new Date() },
              status: { notIn: [TicketStatus.RESOLVED, TicketStatus.ARCHIVED, TicketStatus.CANCELLED] }
            }
          : {})
      },
      orderBy: [{ priority: "desc" }, { slaDueAt: "asc" }],
      include: {
        assignee: { select: { name: true, email: true } },
        department: { select: { name: true } }
      }
    });

    res.json({ data: tickets });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/",
  requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER, Role.SUPPORT_LEAD, Role.AGENT),
  async (req, res, next) => {
    try {
      const payload = ticketSchema.parse(req.body);
      const count = await prisma.ticket.count();
      const ticketNumber = `SH-${String(count + 1047).padStart(5, "0")}`;

      const ticket = await prisma.ticket.create({
        data: {
          ...payload,
          ticketNumber,
          firstResponseAt:
            payload.status === TicketStatus.IN_PROGRESS ? new Date() : undefined
        }
      });

      await prisma.auditLog.create({
        data: {
          actorId: req.user?.id,
          action: "ticket.created",
          entityType: "Ticket",
          entityId: ticket.id,
          ipAddress: req.ip ?? "unknown",
          metadata: { ticketNumber: ticket.ticketNumber, priority: ticket.priority }
        }
      });

      res.status(201).json({ data: ticket });
    } catch (error) {
      next(error);
    }
  }
);

router.patch("/:id/status", async (req, res, next) => {
  try {
    const payload = z.object({ status: z.nativeEnum(TicketStatus) }).parse(req.body);
    const existing = await prisma.ticket.findUnique({ where: { id: req.params.id } });

    if (!existing) {
      throw new ApiError(404, "Ticket not found");
    }

    const ticket = await prisma.ticket.update({
      where: { id: req.params.id },
      data: {
        status: payload.status,
        resolvedAt: payload.status === TicketStatus.RESOLVED ? new Date() : existing.resolvedAt,
        archivedAt: payload.status === TicketStatus.ARCHIVED ? new Date() : existing.archivedAt
      }
    });

    await prisma.auditLog.create({
      data: {
        actorId: req.user?.id,
        action: "ticket.status_changed",
        entityType: "Ticket",
        entityId: ticket.id,
        ipAddress: req.ip ?? "unknown",
        metadata: { from: existing.status, to: ticket.status }
      }
    });

    res.json({ data: ticket });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/comments", async (req, res, next) => {
  try {
    const payload = z.object({
      body: z.string().min(3),
      internal: z.boolean().default(true)
    }).parse(req.body);

    const comment = await prisma.ticketComment.create({
      data: {
        ticketId: req.params.id,
        authorId: req.user!.id,
        body: payload.body,
        internal: payload.internal
      }
    });

    res.status(201).json({ data: comment });
  } catch (error) {
    next(error);
  }
});

export default router;
