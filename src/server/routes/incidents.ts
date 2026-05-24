import { Router } from "express";
import { IncidentSeverity, IncidentStatus, Role } from "@prisma/client";
import { z } from "zod";
import { requireAuth, requireRole } from "../auth";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);

router.get("/", async (_req, res, next) => {
  try {
    const incidents = await prisma.incident.findMany({
      orderBy: [{ startedAt: "desc" }],
      include: { department: { select: { name: true } } }
    });
    res.json({ data: incidents });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/",
  requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER, Role.SUPPORT_LEAD),
  async (req, res, next) => {
    try {
      const payload = z.object({
        title: z.string().min(6),
        severity: z.nativeEnum(IncidentSeverity),
        status: z.nativeEnum(IncidentStatus).default(IncidentStatus.INVESTIGATING),
        departmentId: z.string(),
        commander: z.string().min(2),
        startedAt: z.coerce.date(),
        summary: z.string().min(10),
        publicUpdate: z.string().optional()
      }).parse(req.body);

      const count = await prisma.incident.count();
      const incident = await prisma.incident.create({
        data: {
          ...payload,
          reference: `INC-${new Date().getFullYear()}-${String(count + 31).padStart(4, "0")}`
        }
      });

      await prisma.auditLog.create({
        data: {
          actorId: req.user?.id,
          action: "incident.opened",
          entityType: "Incident",
          entityId: incident.id,
          ipAddress: req.ip ?? "unknown",
          metadata: { reference: incident.reference, severity: incident.severity }
        }
      });

      res.status(201).json({ data: incident });
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id/resolve",
  requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER, Role.SUPPORT_LEAD),
  async (req, res, next) => {
    try {
      const payload = z.object({
        status: z.enum([IncidentStatus.RESOLVED, IncidentStatus.CANCELLED]),
        publicUpdate: z.string().optional()
      }).parse(req.body);
      const incidentId = String(req.params.id);

      const incident = await prisma.incident.update({
        where: { id: incidentId },
        data: {
          status: payload.status,
          resolvedAt: payload.status === IncidentStatus.RESOLVED ? new Date() : null,
          cancelledAt: payload.status === IncidentStatus.CANCELLED ? new Date() : null,
          publicUpdate: payload.publicUpdate
        }
      });

      res.json({ data: incident });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
