import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./lib/prisma";
import { slotRouter } from "./module/slot/slot.router";
import { bookingRouter } from "./module/booking/booking.router";
import { authRouter } from "./module/auth/auth.router";
import { userRouter } from "./module/user/user.router";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "./lib/utils/AppError";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      process.env.CLIENT_URL,
    ].filter(Boolean) as string[],
    credentials: true,
  })
);

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", db: "disconnected" });
  }
});

app.use('/api/slot', slotRouter);

app.use('/api/booking', bookingRouter);

app.use('/api/auth', authRouter);

app.use('/api/user', userRouter)


// Global error handler (must be last)
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;