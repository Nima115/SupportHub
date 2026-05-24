import { Router } from "express";
import { requireAuth } from "../auth";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);

router.get("/", async (_req, res, next) => {
  try {
    const departments = await prisma.department.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: {
            tickets: true,
            incidents: true,
            users: true
          }
        }
      }
    });

    res.json({ data: departments });
  } catch (error) {
    next(error);
  }
});

export default router;
