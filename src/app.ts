import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./lib/prisma";
import { slotRouter } from "./module/slot/slot.router";
import { bookingRouter } from "./module/booking/booking.router";
import { authRouter } from "./module/auth/auth.router";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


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

export default app;