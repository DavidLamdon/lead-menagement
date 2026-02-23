import cors from "cors";
import express from "express";
import { errorHandlerMiddleware } from "./middlewares/errorHandler.middleware";
import authRoutes from "./routes/auth.routes";
import leadRoutes from "./routes/lead.routes";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/auth", authRoutes);
  app.use("/api/leads", leadRoutes);
  app.use(errorHandlerMiddleware);

  return app;
};
