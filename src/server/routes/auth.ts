import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../prisma";
import { ApiError } from "../errors";
import { signSession } from "../auth";

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

router.post("/login", async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
      include: { department: true }
    });

    if (!user || !user.active) {
      throw new ApiError(401, "Invalid credentials");
    }

    const passwordOk = await bcrypt.compare(payload.password, user.passwordHash);
    if (!passwordOk) {
      throw new ApiError(401, "Invalid credentials");
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    const sessionUser = {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    };

    res.json({
      token: signSession(sessionUser),
      user: {
        ...sessionUser,
        department: user.department?.name ?? null
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
