import type { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service.js";
import { AppError } from "../../lib/utils/AppError";

const createBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { slotId, guestId } = req.body;
      if (!slotId || !guestId) {
        throw new AppError(400, "slotId and guestId are required");
      }

      const booking = await bookingService.createBooking(slotId, guestId);
      res.status(201).json(booking);
    } catch (err) {
      next(err);
    }

}

export const bookingController = {
  createBooking
};