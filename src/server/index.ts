import cors from "cors";
import express from "express";
import { config } from "./config";
import auditRoutes from "./routes/audit";
import authRoutes from "./routes/auth";
import dashboardRoutes from "./routes/dashboard";
import departmentRoutes from "./routes/departments";
import incidentRoutes from "./routes/incidents";
import knowledgeRoutes from "./routes/knowledge";
import notificationRoutes from "./routes/notifications";
import ticketRoutes from "./routes/tickets";
import { errorHandler, notFoundHandler } from "./errors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "supporthub-api",
    checkedAt: new Date().toISOString()
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/knowledge", knowledgeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(`SupportHub API listening on ${config.PORT}`);
});
