import { NextFunction, Request, Response } from "express";
import { AppError } from "../../lib/utils/AppError";
import { slotService } from "./slot.service";
// import { AuthRequest } from "../../lib/middleware/requireAuth";

const createSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const hostId = req.userId!;
    const { language, level, startTime, endTime } = req.body;

    if (!language || !level || !startTime || !endTime) {
      throw new AppError(400, "language, level, startTime, and endTime are required");
    }

    const slot = await slotService.createSlot({
      hostId,
      language,
      level,
      startTime,
      endTime,
    });

    res.status(201).json(slot);
  } catch (err) {
    next(err);
  }
}

const getSlots = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const language = typeof req.query.language === "string" ? req.query.language : undefined;
    const level = typeof req.query.level === "string" ? req.query.level : undefined;

    const slots = await slotService.getSlots({ language, level });
    res.json(slots);
  } catch (err) {
    next(err);
  }
}

const updateSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slotId = req.params.id;
    if (typeof slotId !== "string" || !slotId) {
      throw new AppError(400, "Slot ID is required");
    }
    const hostId = req.userId!;
    const updateData = req.body;
    
    const updatedSlot = await slotService.updateSlot(slotId, hostId, updateData);
    res.json(updatedSlot);
  } catch (err) {
    next(err);
  }
}

const deleteSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slotId = req.params.id;
    if (typeof slotId !== "string" || !slotId) {
      throw new AppError(400, "Slot ID is required");
    }

    // console.log("Deleting slot with ID:", slotId, "for user:", req.userId); // Debugging line

    await slotService.deleteSlot(slotId, req.userId!);
    res.json({ message: "Slot deleted" });
  } catch (err) {
    next(err);
  }
}

export const slotController = {
  createSlot,
  getSlots,
  updateSlot,
  deleteSlot
}