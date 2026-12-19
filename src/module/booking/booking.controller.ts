import type { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service.js";
import { AppError } from "../../lib/utils/AppError";

const createBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const guestId = req.userId;
    if (!guestId) {
      throw new AppError(401, "Unauthorized");
    }

    const { slotId } = req.body;
    if (!slotId) {
      throw new AppError(400, "slotId is required");
    }

    const booking = await bookingService.createBooking(slotId, guestId);
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

const myBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new AppError(401, "Unauthorized");
    }

    const bookings = await bookingService.myBookings(userId);
    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

const getToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.userId) throw new AppError(401, "Unauthorized");
    const bookingId = req.params.id;
  if (typeof bookingId !== "string" || !bookingId) {
  throw new AppError(400, "Booking ID is required");
}

    const data = await bookingService.getVideoToken(bookingId, req.userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const bookingController = {
  createBooking,
  myBookings,
  getToken
};