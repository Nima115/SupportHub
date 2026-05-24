import { Router } from "express";
import { NotificationStatus, Role } from "@prisma/client";
import { z } from "zod";
import { requireAuth, requireRole } from "../auth";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const status = req.query.status as NotificationStatus | undefined;
    const notifications = await prisma.notification.findMany({
      where: status ? { status } : undefined,
      orderBy: [{ scheduledFor: "desc" }],
      take: 100
    });
    res.json({ data: notifications });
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
        channel: z.string().min(2),
        recipient: z.string().min(2),
        subject: z.string().min(4),
        scheduledFor: z.coerce.date()
      }).parse(req.body);

      const notification = await prisma.notification.create({ data: payload });
      res.status(201).json({ data: notification });
    } catch (error) {
      next(error);
    }
  }
);

router.patch("/:id/retry", requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER), async (req, res, next) => {
  try {
    const notificationId = String(req.params.id);
    const notification = await prisma.notification.update({
      where: { id: notificationId },
      data: {
        status: NotificationStatus.QUEUED,
        retryCount: { increment: 1 },
        lastError: null,
        scheduledFor: new Date()
      }
    });

    res.json({ data: notification });
  } catch (error) {
    next(error);
  }
});

export default router;
