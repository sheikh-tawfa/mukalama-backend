import { NextFunction, Request, Response } from "express";
import { AppError } from "../../lib/utils/AppError";
import { slotService } from "./slot.service";

const createSlot = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { hostId, language, level, startTime, endTime } = req.body;
      if (!hostId || !language || !level || !startTime || !endTime) {
        throw new AppError(400, "Missing required fields");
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


export const slotController = {
  createSlot,
  getSlots
}