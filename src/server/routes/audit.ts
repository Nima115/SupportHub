import { Router } from "express";
import { Role } from "@prisma/client";
import { requireAuth, requireRole } from "../auth";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);
router.use(requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER, Role.SUPPORT_LEAD));

router.get("/", async (req, res, next) => {
  try {
    const entityType = req.query.entityType as string | undefined;
    const logs = await prisma.auditLog.findMany({
      where: entityType ? { entityType } : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { actor: { select: { name: true, email: true, role: true } } }
    });

    res.json({ data: logs });
  } catch (error) {
    next(error);
  }
});

export default router;
