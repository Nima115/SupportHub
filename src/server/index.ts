import cors from "cors";
import express from "express";
import { config } from "./config";
import authRoutes from "./routes/auth";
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

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(`SupportHub API listening on ${config.PORT}`);
});
