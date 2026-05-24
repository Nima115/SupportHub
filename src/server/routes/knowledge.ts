import { Router } from "express";
import { Role } from "@prisma/client";
import { z } from "zod";
import { requireAuth, requireRole } from "../auth";
import { ApiError } from "../errors";
import { prisma } from "../prisma";

const router = Router();

router.use(requireAuth);

router.get("/", async (_req, res, next) => {
  try {
    const articles = await prisma.knowledgeBaseArticle.findMany({
      where: { published: true },
      orderBy: [{ updatedAt: "desc" }]
    });
    res.json({ data: articles });
  } catch (error) {
    next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const article = await prisma.knowledgeBaseArticle.findUnique({
      where: { slug: req.params.slug }
    });

    if (!article || !article.published) {
      throw new ApiError(404, "Article not found");
    }

    res.json({ data: article });
  } catch (error) {
    next(error);
  }
});

router.post("/", requireRole(Role.ADMIN, Role.OPERATIONS_MANAGER, Role.SUPPORT_LEAD), async (req, res, next) => {
  try {
    const payload = z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/),
      title: z.string().min(4),
      category: z.string().min(2),
      summary: z.string().min(10),
      body: z.string().min(20),
      published: z.boolean().default(false),
      staleAfter: z.coerce.date().optional()
    }).parse(req.body);

    const article = await prisma.knowledgeBaseArticle.create({
      data: {
        ...payload,
        updatedBy: req.user!.name
      }
    });

    res.status(201).json({ data: article });
  } catch (error) {
    next(error);
  }
});

export default router;
